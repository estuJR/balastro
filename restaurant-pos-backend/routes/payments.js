const express = require('express');
const router = express.Router();
const { Payment } = require('../models');

// POST /api/payments
router.post('/', async (req, res) => {
  try {
    const { order_id, method, amount_paid, change_given, tip_amount, reference, notes } = req.body;

    if (!order_id || !method || amount_paid == null) {
      return res.status(400).json({
        success: false,
        message: 'Faltan datos: order_id, method y amount_paid son obligatorios',
      });
    }

    const nuevoPago = await Payment.create({
      order_id,
      method,
      amount_paid,
      change_given: change_given || 0,
      tip_amount: tip_amount || 0,
      reference: reference || null,
      notes: notes || null,
      status: 'completed',
      paid_at: new Date(),
    });

    return res.json({
      success: true,
      message: 'Pago registrado correctamente',
      data: nuevoPago,
    });
  } catch (err) {
    console.error('POST /api/payments error:', err);
    return res.status(500).json({
      success: false,
      message: 'Error al registrar pago',
      error: err.message,
    });
  }
});

// GET /api/payments
router.get('/', async (req, res) => {
  try {
    const pagos = await Payment.findAll({
      order: [['paid_at', 'DESC']],
    });

    return res.json({
      success: true,
      data: pagos,
    });
  } catch (err) {
    console.error('GET /api/payments error:', err);
    return res.status(500).json({
      success: false,
      message: 'Error al obtener pagos',
      error: err.message,
    });
  }
});

module.exports = router;