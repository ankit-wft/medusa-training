import { model } from "@medusajs/framework/utils";

const Author = model.define("author",{
    id: model.id().primaryKey(),
    name: model.text().unique()
})

export default Author