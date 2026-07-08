"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppMod = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const movies_class_1 = require("../classes/movies.class");
const movies_con_1 = require("../controllers/movies.con");
const movies_service_1 = require("../services/movies.service");
const movies_seed_1 = require("../seed/movies.seed");
const auth_module_1 = require("../auth/auth.module");
const users_module_1 = require("./users.module");
let AppMod = class AppMod {
};
exports.AppMod = AppMod;
exports.AppMod = AppMod = __decorate([
    (0, common_1.Module)({
        imports: [
            users_module_1.UsersModule,
            auth_module_1.AuthModule,
            typeorm_1.TypeOrmModule.forFeature([movies_class_1.MoviesClass]),
        ],
        controllers: [movies_con_1.MovieController],
        providers: [movies_service_1.MovieService, movies_seed_1.MoviesSeedService],
    })
], AppMod);
//# sourceMappingURL=app.mod.js.map