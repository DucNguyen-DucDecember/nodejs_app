const express = require("express")
const router = express.Router()

// Import controllers
const CategoryController = require("../apps/controllers/category")
const ProductController = require("../apps/controllers/product")
const CommentController = require("../apps/controllers/comment")
const CustomerController = require("../apps/controllers/customer")
const UserController = require("../apps/controllers/user")
const BannerController = require("../apps/controllers/banner")
const ForgotController = require("../apps/controllers/forgot")
const OrderController = require("../apps/controllers/order")
const AdminOrderController = require("../apps/controllers/adminOrder")

// Import middlewares
const { categoryRules, categoryValidator } = require("../apps/middlewares/categoryValidator")
const { commentRules, commentValidator } = require("../apps/middlewares/commentsValidator")
const { registerRules, registerValidator } = require("../apps/middlewares/registerValidator")
const { loginRules, loginValidator } = require("../apps/middlewares/loginValidator")
const UploadMiddleware = require("../apps/middlewares/upload")
const { verifyAccessToken, verifyRefreshToken } = require("../apps/middlewares/customerAuth")
const { userRules, userValidator } = require("../apps/middlewares/userValidator")
const { userLoginRules, userLoginValidator } = require("../apps/middlewares/userLoginValidator")
const { verifyUserAccessToken, verifyUserRefreshToken } = require("../apps/middlewares/userAuth")
const { authorizedRole } = require("../apps/middlewares/checkRoleUser")
const { createOrderRules, createOrderValidator } = require("../apps/middlewares/orderValidator")
const { verifyCustomer } = require("../apps/middlewares/orderAuth")

// Category
router.get("/categories", CategoryController.findAll)
router.get("/categories/:id", CategoryController.findOne)
router.post("/categories", categoryRules, categoryValidator, CategoryController.create)
router.put("/categories/:id", categoryRules, categoryValidator, CategoryController.update)
router.delete("/categories/:id", CategoryController.remove)

// Product
router.get("/products", ProductController.findAll)
router.get("/products/:id", ProductController.findOne)
router.post("/products/create", UploadMiddleware.single("image"), ProductController.create)
router.put("/products/update/:id", UploadMiddleware.single("image"), ProductController.update)
router.delete("/products/delete/:id", ProductController.delete)

// Comment
router.get("/products/:id/comments", CommentController.findByProductId)
router.post("/products/:id/comments", commentRules, commentValidator, CommentController.create)

// Customer
router.post("/auth/customers/register", registerRules, registerValidator, CustomerController.register)
router.post("/auth/customers/login", loginRules, loginValidator, CustomerController.login)
router.get("/auth/customers/me", verifyAccessToken, CustomerController.getMe)
router.post("/auth/customers/refresh", verifyRefreshToken, CustomerController.refreshToken)
router.post("/auth/customers/logout", verifyAccessToken, CustomerController.logout)
router.put("/auth/customers/:id", verifyAccessToken, CustomerController.update)
router.delete("/auth/customers/:id", verifyAccessToken, CustomerController.delete)
router.get("/auth/customers", verifyAccessToken, CustomerController.findAll)

// User
router.post("/auth/users/register", userRules, userValidator, UserController.register)
router.post("/auth/users/login", userLoginRules, userLoginValidator, UserController.login)
router.get("/auth/users/me", verifyUserAccessToken, UserController.me)
router.post("/auth/users/refresh", verifyUserRefreshToken, UserController.refreshToken)
router.get("/auth/users", verifyUserAccessToken, authorizedRole("admin"), UserController.findAll)
router.get("/auth/users/:id", verifyUserAccessToken, UserController.findOne)
router.put("/auth/users/:id", verifyUserAccessToken, authorizedRole("admin"), UserController.update)
router.delete("/auth/users/:id", verifyUserAccessToken, authorizedRole("admin"), UserController.delete)
router.post("/auth/users/logout", verifyUserAccessToken, UserController.logout)

// Banner
router.get("/banners", BannerController.findAll)
router.get("/banners/:id", BannerController.findOne)
router.post("/banners", UploadMiddleware.single("image"), BannerController.create)
router.put("/banners/:id", UploadMiddleware.single("image"), BannerController.update)
router.delete("/banners/:id", BannerController.delete)

// Forgot
router.post("/forgot-password", ForgotController.forgotPassword)
router.post("/verify-otp", ForgotController.verifyOtp)
router.post("/reset-password", ForgotController.resetPassword)

// Order
router.post("/customers/orders", verifyCustomer, createOrderRules, createOrderValidator, OrderController.create)
router.get("/customers/orders", verifyCustomer, OrderController.findByCustomerId)
router.get("/customers/orders/:id", verifyAccessToken, OrderController.findOne)
router.get("/admin/customers/orders", verifyUserAccessToken, authorizedRole("admin"), AdminOrderController.filterOrders)
router.put("/admin/customers/orders/:id", verifyUserAccessToken, authorizedRole("admin"), AdminOrderController.update)
router.delete("/admin/customers/orders/:id", verifyUserAccessToken, authorizedRole("admin"), AdminOrderController.delete)
router.get("/admin/orders", verifyUserAccessToken, authorizedRole("admin"), AdminOrderController.findAll)

module.exports = router