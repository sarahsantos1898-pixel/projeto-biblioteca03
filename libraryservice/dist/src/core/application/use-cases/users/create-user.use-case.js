"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserUseCase = void 0;
const common_1 = require("@nestjs/common");
const user_entity_1 = require("../../../domain/entities/user.entity");
const user_repository_interface_1 = require("../../../domain/repositories/user.repository.interface");
const messaging_interface_1 = require("../../ports/messaging.interface");
let CreateUserUseCase = class CreateUserUseCase {
    userRepository;
    messagingService;
    constructor(userRepository, messagingService) {
        this.userRepository = userRepository;
        this.messagingService = messagingService;
    }
    async execute(request) {
        const user = new user_entity_1.User(Date.now().toString(), request.name, request.email, new Date());
        await this.userRepository.create(user);
        await this.messagingService.publish('user.created', {
            userId: user.id,
            name: user.name,
            email: user.email,
        });
        return { user };
    }
};
exports.CreateUserUseCase = CreateUserUseCase;
exports.CreateUserUseCase = CreateUserUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof user_repository_interface_1.IUserRepository !== "undefined" && user_repository_interface_1.IUserRepository) === "function" ? _a : Object, typeof (_b = typeof messaging_interface_1.IMessagingService !== "undefined" && messaging_interface_1.IMessagingService) === "function" ? _b : Object])
], CreateUserUseCase);
//# sourceMappingURL=create-user.use-case.js.map