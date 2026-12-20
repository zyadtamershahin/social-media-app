"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth_service = void 0;
const dataBase_repository_1 = require("../../database/repository/dataBase.repository");
const user_model_1 = require("../../database/model/user.model");
const error_exception_1 = require("../../common/exception/error.exception");
const encreption_service_1 = require("../../common/service/encreption.service");
const token_service_1 = require("../../common/service/token.service");
const redis_service_1 = require("../../common/service/redis.service");
const email_service_1 = require("../../common/service/email.service");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const cloud_service_1 = require("../../common/service/cloud.service");
class auth_service {
    authrepository;
    user_model;
    constructor() {
        this.authrepository = new dataBase_repository_1.DataBaseRepository(user_model_1.UserModel);
        this.user_model = this.user_model = user_model_1.UserModel;
    }
    async Login(data) {
        let { email, password } = data;
        let existed_user = await this.authrepository.findOne({ filter: { email } });
        if (!existed_user) {
            throw new error_exception_1.not_Found_error("user not found");
        }
        if (!existed_user.isVerified) {
            throw new error_exception_1.bad_Request_error("user not verifed");
        }
        let matched_password = (0, encreption_service_1.compare_hash)({ plain_text: password, hash_text: existed_user.password });
        if (!matched_password) {
            throw new error_exception_1.bad_Request_error("password not match");
        }
        let { access_token, refresh_token } = (0, token_service_1.generate_token)(existed_user);
        return { message: "user login succsesfuly", access_token, refresh_token };
    }
    async signup(data, file) {
        let { name, email, password, confirm_password, age, phone } = data;
        let existed_user = await this.authrepository.findOne({ filter: { email } });
        if (existed_user) {
            throw new error_exception_1.bad_Request_error("user exists");
        }
        let hashed_password = await (0, encreption_service_1.genrate_hash)({ plain_text: password });
        if (!hashed_password) {
            throw new error_exception_1.bad_Request_error("somthing went wrong");
        }
        let otp = Math.round(Math.random() * 1000000);
        let key;
        if (file) {
            key = await cloud_service_1.S3_service.uploadLargeAsset({ file: file });
            let added_user = await this.authrepository.create({ email, password: hashed_password, age, phone, name, image: key });
        }
        let added_user = await this.authrepository.create({ email, password: hashed_password, age, phone, name });
        redis_service_1.redis_service_instance.set(`${added_user._id}:OTP`, String(otp), 60);
        let token = (0, token_service_1.generate_token)(added_user);
        let html = `
            <h1>welcome </h1>
            <button onClick = "http://localhost/3000/auth/verify-account?token=${token}"> complete your verify </button>
            `;
        await (0, email_service_1.send_email)({ to: added_user.email, subject: "signup", html: `<h1>${otp}</h1>` });
        return { message: "signup", added_user };
    }
    async get_user_by_id(id) {
        let user_data = await this.authrepository.findOne({ filter: { _id: id } });
        if (!user_data) {
            throw new error_exception_1.bad_Request_error("user not found");
        }
        return { message: "user found", user_data };
    }
    async verify(params) {
        let { token } = params;
        let decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        if (!decoded || !decoded.id) {
            throw new error_exception_1.bad_Request_error("invalid token");
        }
        let updated_user = await this.user_model.findByIdAndUpdate(decoded.id, { isVerified: true });
        return { message: "account verifed" };
    }
}
exports.auth_service = auth_service;
const auth_service_instance = new auth_service();
exports.default = auth_service_instance;
