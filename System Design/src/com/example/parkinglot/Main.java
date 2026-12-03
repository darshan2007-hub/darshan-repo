package com.example.parkinglot;

import com.example.parkinglot.model.*;
import com.example.parkinglot.service.EntryGate;
import com.example.parkinglot.service.ExitGate;
import com.example.parkinglot.service.ParkingLot;

import java.time.LocalDateTime;

public class Main {

    public static void main(String[] args) {
        ParkingLot.resetInstance();
        ParkingLot lot = ParkingLot.getInstance("Metro Plaza Parking");

        ParkingFloor floor1 = new ParkingFloor(1);
        floor1.addSpot(new ParkingSpot("A1-M1", 1, SpotType.MOTORCYCLE));
        floor1.addSpot(new ParkingSpot("A1-C1", 1, SpotType.COMPACT));
        floor1.addSpot(new ParkingSpot("A1-C2", 1, SpotType.COMPACT));
        floor1.addSpot(new ParkingSpot("A1-L1", 1, SpotType.LARGE));

        ParkingFloor floor2 = new ParkingFloor(2);
        floor2.addSpot(new ParkingSpot("A2-C1", 2, SpotType.COMPACT));
        floor2.addSpot(new ParkingSpot("A2-L1", 2, SpotType.LARGE));

        lot.addFloor(floor1);
        lot.addFloor(floor2);

        EntryGate entryGate = new EntryGate("ENTRY-1", lot);
        ExitGate exitGate = new ExitGate("EXIT-1", lot);

        System.out.println(lot.getDisplayBoard());

        LocalDateTime now = LocalDateTime.of(2026, 12, 5, 9, 30);
        Ticket bikeTicket = entryGate.processEntry(new Vehicle("TN-38-BK-2468", VehicleType.MOTORCYCLE), now);
        Ticket carTicket = entryGate.processEntry(new Vehicle("TN-38-CAR-1357", VehicleType.CAR), now);
        Ticket truckTicket = entryGate.processEntry(new Vehicle("TN-38-TR-8642", VehicleType.TRUCK), now);

        System.out.println("Issued: " + bikeTicket.getTicketId() + " -> Spot " + bikeTicket.getSpot().getSpotId());
        System.out.println("Issued: " + carTicket.getTicketId() + " -> Spot " + carTicket.getSpot().getSpotId());
        System.out.println("Issued: " + truckTicket.getTicketId() + " -> Spot " + truckTicket.getSpot().getSpotId());
        System.out.println();
        System.out.println(lot.getDisplayBoard());

        PaymentReceipt carReceipt = exitGate.processExit(carTicket.getTicketId(), PaymentMethod.UPI, now.plusHours(2).plusMinutes(15));
        System.out.println("Exit Receipt: " + carReceipt);
        System.out.println();
        System.out.println(lot.getDisplayBoard());
    }
}
