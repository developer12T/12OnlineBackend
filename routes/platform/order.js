const express = require('express')
const {
  getOrder,
  // insert,
  removeOrder,
  getDashboardData,
  updateStatusM3Success,
  updateStatusM3Success2,
  addOrderMakroPro,
  addOrderAmaze,
  exportOrderExcel,
  updateInvoiceAndCo,
  printDeliveyMackro,
  streamMakroPdf,
  updateItemNameM3,
  updateInvFromExcel,
  updateInvoNumber,
  exportOrderStockExcel,
  exportSapSalesOrder
} = require('../../controllers/order.controller')

const {
  searchOrder,
  updateOrderShipping,
  getOrderByNumber,
  getOrderDetail
} = require('../../controllers/onlineOrder.controller')

const upload = require('../../middleware/uploadExcel')

const router = express.Router()

router.post('/all', getOrder)
router.post('/printDeliveyMackro', printDeliveyMackro)
router.delete('/delete', removeOrder)
router.post('/getDashboardData', getDashboardData)
router.post('/m3/update-status-success', updateStatusM3Success)
router.get('/m3/update-status-success2', updateStatusM3Success2)
router.get('/addOrderMakroPro', addOrderMakroPro)
router.get('/addOrderAmaze', addOrderAmaze)
router.get('/export/excel', exportOrderExcel)
router.get('/updateInvoiceAndCo', updateInvoiceAndCo)
router.get('/updateItemNameM3', updateItemNameM3)
router.get('/updateInvoNumber', updateInvoNumber)
router.post('/export-summary', exportOrderStockExcel)
router.post('/export-sap', exportSapSalesOrder)

// Online Portal - Search and Update Orders
router.post('/search', searchOrder)
router.put('/update/:orderNumber', updateOrderShipping)
router.get('/detail/:orderNumber', getOrderDetail)
router.get('/:orderNumber', getOrderByNumber)

router.post(
  '/upload-invoice-excel',
  upload.single('data'), // 👈 field name = data
  updateInvFromExcel
)

// ✅ ต้องมีบรรทัดนี้
router.get('/makro/pdf/:token', streamMakroPdf)
module.exports = router
