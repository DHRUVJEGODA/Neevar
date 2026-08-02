const express = require("express");
const router = express.Router();
const {
  createOrder, getMyOrders, getOrder, updateOrderToPaid, getOrders, updateOrderStatus,
} = require("../controllers/orderController");
const { protect, admin } = require("../middleware/auth");

router.route("/").post(protect, createOrder).get(protect, admin, getOrders);
router.get("/myorders", protect, getMyOrders);
router.route("/:id").get(protect, getOrder);
router.put("/:id/pay", protect, updateOrderToPaid);
router.put("/:id/status", protect, admin, updateOrderStatus);

module.exports = router;
