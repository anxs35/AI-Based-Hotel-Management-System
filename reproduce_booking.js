const BASE_URL = 'http://localhost:5000/api';

async function runTest() {
    try {
        console.log('1. Registering new user...');
        const email = `testuser${Date.now()}@example.com`;
        const password = 'password123';

        const registerRes = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Test User', email, password })
        });

        if (!registerRes.ok) throw new Error(await registerRes.text());
        const userData = await registerRes.json();
        const token = userData.token;
        console.log('User registered. Token acquired.');

        console.log('2. Fetching rooms...');
        const roomsRes = await fetch(`${BASE_URL}/rooms`);
        const rooms = await roomsRes.json();
        const room = rooms[0];
        if (!room) throw new Error('No rooms found');
        console.log('Room found:', room.name);

        console.log('3. Creating booking...');
        const checkIn = new Date().toISOString();
        const checkOutDate = new Date();
        checkOutDate.setDate(checkOutDate.getDate() + 2);
        const checkOut = checkOutDate.toISOString();

        const bookingData = {
            room: room._id,
            checkIn,
            checkOut,
            totalPrice: room.price * 2,
            paymentId: 'test-payment-id'
        };

        const bookingRes = await fetch(`${BASE_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(bookingData)
        });

        if (!bookingRes.ok) throw new Error(await bookingRes.text());
        const booking = await bookingRes.json();
        console.log('Booking created:', booking._id);

        console.log('4. Fetching My Bookings...');
        const myBookingsRes = await fetch(`${BASE_URL}/bookings/mybookings`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!myBookingsRes.ok) throw new Error(await myBookingsRes.text());
        const myBookings = await myBookingsRes.json();

        console.log('My Bookings Count:', myBookings.length);
        if (myBookings.length > 0) {
            console.log('SUCCESS: Booking found in My Bookings.');
            console.log('Booking Status:', myBookings[0].status);
        } else {
            console.error('FAILURE: Booking NOT found in My Bookings.');
        }

    } catch (error) {
        console.error('Test Failed:', error);
    }
}

runTest();
