import { rooms, bookings } from "./data/data.js";

import {
    searchRooms,
    filterByCapacity
} from "./utils/roomUtils.js";

import {
    createBooking
} from "./services/bookingService.js";

console.log("1. Аудиторияны іздеу");
console.log("Күтілетін: 301");
console.log(searchRooms(rooms, "301"));
console.log("2. Сыйымдылық бойынша сүзгілеу");
console.log("Күтілетін: 301 және 502");
console.log(filterByCapacity(rooms, 30));

function test(roomId, startTime, endTime, expected) {
    const candidate = {
        id: 2,
        roomId: roomId,
        studentName: "Dana",
        date: "2026-12-10",
        startTime: startTime,
        endTime: endTime
    };
    const result = createBooking(
        rooms, bookings, candidate
    );
    console.log("\nАудитория ID:", roomId);
    console.log("Уақыт:", startTime, endTime);
    console.log("Күтілетін:", expected);
    console.log("Нақты нәтиже:", result);
}

test(1, "09:30", "10:30", "Бас тарту");
test(1, "11:30", "12:00", "Сәтті");
test(2, "10:00", "11:30", "Сәтті");
test(1, "11:00", "10:00", "Уақыт дұрыс емес");
test(999, "10:00", "11:30", "Аудитория табылмады");