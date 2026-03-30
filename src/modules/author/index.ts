import { Module } from "@medusajs/framework/utils"
import authorService from "./service"

export const AUTHOR_MODULE = "author"

export default Module(AUTHOR_MODULE, {service: authorService})