"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../middleware/auth.middleware");
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
router.get("/profile", auth_middleware_1.authenticate, async (req, res) => {
    const userId = req.user?.userId;
    const user = await User_1.User.findByPk(userId, {
        attributes: ["id", "name", "email"],
    });
    res.json(user);
});
exports.default = router;
//# sourceMappingURL=user.routes.js.map