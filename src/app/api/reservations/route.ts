import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

// GET → fetch reservations
export async function GET() {
  const reservations = await prisma.reservation.findMany({
    include: {
      inventory: {
        include: {
          product: true,
          warehouse: true,
        },
      },
    },
  });

  return NextResponse.json(reservations);
}

// POST → create reservation
export async function POST(req: Request) {
  const body = await req.json();

  const inventory = await prisma.inventory.findUnique({
    where: {
      id: body.inventoryId,
    },
  });

  if (!inventory) {
    return NextResponse.json(
      { error: "Inventory not found" },
      { status: 404 }
    );
  }

  const available =
    inventory.totalStock -
    inventory.reservedStock;

  if (available < body.quantity) {
    return NextResponse.json(
      { error: "Not enough stock" },
      { status: 400 }
    );
  }

  await prisma.inventory.update({
    where: {
      id: body.inventoryId,
    },
    data: {
      reservedStock:
        inventory.reservedStock +
        body.quantity,
    },
  });

  const reservation =
    await prisma.reservation.create({
      data: {
        inventoryId: body.inventoryId,
        quantity: body.quantity,
        status: "PENDING",
        expiresAt: new Date(
          Date.now() +
            15 * 60 * 1000
        ),
      },
    });

  return NextResponse.json(
    reservation
  );
}

// PUT → confirm reservation
export async function PUT(req: Request) {
  const body = await req.json();

  const reservation =
    await prisma.reservation.update({
      where: {
        id: body.reservationId,
      },
      data: {
        status: "CONFIRMED",
      },
    });

  return NextResponse.json(
    reservation
  );
}

// DELETE → release reservation
export async function DELETE(req: Request) {
  const body = await req.json();

  const reservation =
    await prisma.reservation.findUnique({
      where: {
        id: body.reservationId,
      },
    });

  if (!reservation) {
    return NextResponse.json(
      { error: "Reservation not found" },
      { status: 404 }
    );
  }

  const inventory =
    await prisma.inventory.findUnique({
      where: {
        id: reservation.inventoryId,
      },
    });

  if (!inventory) {
    return NextResponse.json(
      { error: "Inventory not found" },
      { status: 404 }
    );
  }

  await prisma.inventory.update({
    where: {
      id: inventory.id,
    },
    data: {
      reservedStock:
        inventory.reservedStock -
        reservation.quantity,
    },
  });

  const released =
    await prisma.reservation.update({
      where: {
        id: body.reservationId,
      },
      data: {
        status: "RELEASED",
      },
    });

  return NextResponse.json(
    released
  );
}