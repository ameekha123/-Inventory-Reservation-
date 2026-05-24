import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

  const warehouse1 =
  await prisma.warehouse.create({
    data:{
      name:"Chennai"
    }
  });

  const warehouse2 =
  await prisma.warehouse.create({
    data:{
      name:"Bangalore"
    }
  });

  const product1 =
  await prisma.product.create({
    data:{
      name:"iPhone 16"
    }
  });

  const product2 =
  await prisma.product.create({
    data:{
      name:"MacBook Pro"
    }
  });

  await prisma.inventory.createMany({

    data:[

      {
        productId:product1.id,
        warehouseId:warehouse1.id,
        totalStock:10
      },

      {
        productId:product2.id,
        warehouseId:warehouse2.id,
        totalStock:5
      }

    ]

  });

}

main()
.then(()=>{
  console.log("Seeded");
})
.catch(console.error)
.finally(async()=>{
  await prisma.$disconnect();
});