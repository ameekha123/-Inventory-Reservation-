import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {

const inventory =
await prisma.inventory.findMany({

include:{

product:true,

warehouse:true

}

});

return Response.json(inventory);

}