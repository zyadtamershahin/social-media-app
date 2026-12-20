"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validation_service_1 = require("../../common/service/validation.service");
const auth_dto_1 = require("../auth/dto/auth.dto");
const success_response_1 = require("../../common/exception/success.response");
const auth_middleware_1 = require("../../common/middleware/auth.middleware");
const auth_service_1 = __importDefault(require("./auth.service"));
const multer_service_1 = require("../../common/service/multer.service");
const multer_enum_1 = require("../../common/enums/multer.enum");
const router = (0, express_1.Router)();
router.post('/login', (0, validation_service_1.validation)(auth_dto_1.login_schema), async (req, res) => {
    let data = auth_service_1.default.Login(req.body);
    (0, success_response_1.success_response)({ res, message: "login succses", data });
});
router.post("/singup", (0, multer_service_1.upload)({ storageKey: multer_enum_1.multer_enum.memory_storage }).single("image"), (0, validation_service_1.validation)(auth_dto_1.signup_schema), async (req, res) => {
    let data = await auth_service_1.default.signup(req.body, req.file);
    (0, success_response_1.success_response)({ res, message: "signup", data });
});
router.get("/get-user-by-id", auth_middleware_1.auth, async (req, res) => {
    let data = await auth_service_1.default.get_user_by_id(req.userId);
    (0, success_response_1.success_response)({ res, message: "done", data });
});
router.get("/vAccount", (req, res) => {
    let data = auth_service_1.default.verify(req.query);
    (0, success_response_1.success_response)({ res, data, message: "account verifed" });
});
exports.default = router;
