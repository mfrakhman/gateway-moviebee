"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoviesProxyMiddleware = void 0;
const common_1 = require("@nestjs/common");
const http_proxy_middleware_1 = require("http-proxy-middleware");
let MoviesProxyMiddleware = class MoviesProxyMiddleware {
    proxy = (0, http_proxy_middleware_1.createProxyMiddleware)({
        target: process.env.MOVIE_SERVICE_URL ?? 'http://movie-moviebee:3000',
        changeOrigin: true,
        onError: (_err, _req, res) => {
            res.status(502).json({ message: 'Movie service unavailable' });
        },
    });
    use(req, res, next) {
        this.proxy(req, res, next);
    }
};
exports.MoviesProxyMiddleware = MoviesProxyMiddleware;
exports.MoviesProxyMiddleware = MoviesProxyMiddleware = __decorate([
    (0, common_1.Injectable)()
], MoviesProxyMiddleware);
//# sourceMappingURL=movies-proxy.middleware.js.map