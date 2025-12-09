"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = readFile;
const node_fs_1 = __importDefault(require("node:fs"));
async function readFile(file) {
    const data = await node_fs_1.default.promises.readFile(file, "utf8");
    return data;
}
