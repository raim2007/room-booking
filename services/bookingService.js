export function isRoomAvailable(bookings, candidate) {
    return !bookings.some(b =>
        b.roomId === candidate.roomId &&
        b.date === candidate.date &&
        candidate.startTime < b.endTime &&
        candidate.endTime > b.startTime
    );
}

export function createBooking(rooms, bookings, candidate) {
    if (!rooms.some(r => r.id === candidate.roomId)) {
        return {
            success: false,
            bookings,
            error: "Аудитория табылмады"
        };
    }
    if (candidate.startTime >= candidate.endTime) {
        return {
            success: false,
            bookings,
            error: "Уақыт аралығы дұрыс емес"
        };
    }
    if (bookings.some(b => b.id === candidate.id)) {
        return {
            success: false,
            bookings,
            error: "ID қайталанады"
        };
    }
    if (!isRoomAvailable(bookings, candidate)) {
        return {
            success: false,
            bookings,
            error: "Уақыт аралықтары қабаттасады"
        };
    }
    return {
        success: true,
        bookings: [...bookings, candidate],
        error: null
    };
}