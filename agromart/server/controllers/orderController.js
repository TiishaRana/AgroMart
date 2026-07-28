const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');

// @desc   Create order
// @route  POST /api/orders
const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod, notes } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No order items' });
    }

    // Validate products and build order items
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product).populate('farmer', 'name');
      if (!product || !product.isActive) {
        return res.status(400).json({ success: false, message: `Product ${item.product} not available` });
      }
      if (product.quantity < item.quantity) {
        return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}` });
      }

      const subtotal = product.price * item.quantity;
      totalAmount += subtotal;

      orderItems.push({
        product: product._id,
        farmer: product.farmer._id,
        name: product.name,
        image: product.images[0] || '',
        price: product.price,
        priceUnit: product.priceUnit,
        quantity: item.quantity,
        subtotal,
      });

      // Reduce stock
      product.quantity -= item.quantity;
      product.totalSales += item.quantity;
      await product.save({ validateBeforeSave: false });
    }

    const order = await Order.create({
      buyer: req.user._id,
      items: orderItems,
      totalAmount,
      shippingAddress,
      paymentMethod: paymentMethod || 'cod',
      notes,
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // +7 days
    });

    // Clear the user's cart after order
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [], totalAmount: 0 });

    await order.populate('items.product', 'name images');

    res.status(201).json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get buyer's orders
// @route  GET /api/orders/my
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user._id })
      .populate('items.product', 'name images')
      .populate('items.farmer', 'name farmName')
      .sort('-createdAt');
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get orders for a farmer
// @route  GET /api/orders/farmer
const getFarmerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ 'items.farmer': req.user._id })
      .populate('buyer', 'name email phone')
      .populate('items.product', 'name images')
      .sort('-createdAt');
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get single order
// @route  GET /api/orders/:id
const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('buyer', 'name email phone')
      .populate('items.product', 'name images category')
      .populate('items.farmer', 'name farmName phone');

    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    const isOwner = order.buyer._id.toString() === req.user._id.toString();
    const isFarmer = order.items.some((i) => i.farmer._id.toString() === req.user._id.toString());
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isFarmer && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Update order status
// @route  PUT /api/orders/:id/status
const updateOrderStatus = async (req, res) => {
  try {
    const { status, trackingNumber } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    const isFarmer = order.items.some((i) => i.farmer.toString() === req.user._id.toString());
    if (!isFarmer && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    order.status = status;
    if (trackingNumber) order.trackingNumber = trackingNumber;
    if (status === 'delivered') order.deliveredAt = new Date();
    if (status === 'cancelled') order.cancelledAt = new Date();

    await order.save();
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Cancel order (buyer)
// @route  PUT /api/orders/:id/cancel
const cancelOrder = async (req, res) => {
  try {
    const { cancelReason } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (order.buyer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (['shipped', 'delivered'].includes(order.status)) {
      return res.status(400).json({ success: false, message: 'Cannot cancel a shipped/delivered order' });
    }

    order.status = 'cancelled';
    order.cancelReason = cancelReason;
    order.cancelledAt = new Date();

    // Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { quantity: item.quantity, totalSales: -item.quantity },
      });
    }

    await order.save();
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Raise dispute
// @route  PUT /api/orders/:id/dispute
const raiseDispute = async (req, res) => {
  try {
    const { disputeReason } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (order.buyer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    order.disputeReason = disputeReason;
    order.disputeStatus = 'open';
    order.status = 'disputed';
    await order.save();

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Farmer sales analytics
// @route  GET /api/orders/analytics
const getFarmerAnalytics = async (req, res) => {
  try {
    const orders = await Order.find({ 'items.farmer': req.user._id });

    let totalRevenue = 0;
    let totalOrders = orders.length;
    let pendingOrders = 0;
    let deliveredOrders = 0;
    const monthlySales = {};

    orders.forEach((order) => {
      const farmerItems = order.items.filter(
        (i) => i.farmer.toString() === req.user._id.toString()
      );
      const revenue = farmerItems.reduce((s, i) => s + i.subtotal, 0);
      totalRevenue += revenue;

      if (order.status === 'pending') pendingOrders++;
      if (order.status === 'delivered') deliveredOrders++;

      const month = new Date(order.createdAt).toLocaleString('default', { month: 'short', year: 'numeric' });
      monthlySales[month] = (monthlySales[month] || 0) + revenue;
    });

    res.json({
      success: true,
      analytics: {
        totalRevenue,
        totalOrders,
        pendingOrders,
        deliveredOrders,
        monthlySales: Object.entries(monthlySales).map(([month, revenue]) => ({ month, revenue })),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createOrder, getMyOrders, getFarmerOrders, getOrder,
  updateOrderStatus, cancelOrder, raiseDispute, getFarmerAnalytics,
};
