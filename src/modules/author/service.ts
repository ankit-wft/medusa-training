import { MedusaService } from "@medusajs/framework/utils";
import Author from "./models/author";

class authorService extends MedusaService({Author}){}

export default authorService