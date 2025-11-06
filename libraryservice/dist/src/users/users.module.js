"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersModule = void 0;
const common_1 = require("@nestjs/common");
const users_controller_1 = require("../infrastructure/controllers/users.controller");
const create_user_use_case_1 = require("../core/application/use-cases/users/create-user.use-case");
const get_users_use_case_1 = require("../core/application/use-cases/users/get-users.use-case");
const in_memory_user_repository_1 = require("../infrastructure/repositories/in-memory-user.repository");
const rabbitmq_service_1 = require("../infrastructure/messaging/rabbitmq.service");
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        controllers: [users_controller_1.UsersController],
        providers: [
            create_user_use_case_1.CreateUserUseCase,
            get_users_use_case_1.GetUsersUseCase,
            {
                provide: 'IUserRepository',
                useClass: in_memory_user_repository_1.InMemoryUserRepository,
            },
            {
                provide: 'IMessagingService',
                useClass: rabbitmq_service_1.RabbitMQService,
            },
        ],
    })
], UsersModule);
//# sourceMappingURL=users.module.js.map