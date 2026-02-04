const Booking = require("../models/Booking");
const Seat = require("../models/Seat");
const Show = require("../models/Show");
const Payment = require("../models/Payment");

// @desc    Lock seats for 10 minutes
// @route   POST /api/bookings/lock
// @access  Private
exports.lockSeats = async (req, res) => {
    try {
        const { showId, seatNumbers } = req.body;
        const userId = req.user._id;

        // 1. Check if show exists
        const show = await Show.findById(showId);
        if (!show) {
            return res.status(404).json({ message: "Show not found" });
        }

        // 2. Check if any of these seats are already Locked or Booked
        const existingSeats = await Seat.find({
            show: showId,
            seatNumber: { $in: seatNumbers },
            $or: [
                { status: "Booked" },
                { status: "Locked", lockExpiresAt: { $gt: new Date() } }
            ]
        });

        if (existingSeats.length > 0) {
            return res.status(400).json({
                message: "Some seats are already taken or locked",
                unavailableSeats: existingSeats.map(s => s.seatNumber)
            });
        }

        // 3. Lock the seats
        const lockExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

        const lockPromises = seatNumbers.map(seatNumber => {
            return Seat.findOneAndUpdate(
                { show: showId, seatNumber },
                {
                    status: "Locked",
                    lockedBy: userId,
                    lockExpiresAt
                },
                { upsert: true, new: true }
            );
        });

        await Promise.all(lockPromises);

        res.status(200).json({
            message: "Seats locked successfully",
            expiresAt: lockExpiresAt
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error during seat locking" });
    }
};

// @desc    Confirm booking after payment
// @route   POST /api/bookings/confirm
// @access  Private
exports.confirmBooking = async (req, res) => {
    try {
        const { showId, seatNumbers, transactionId, paymentMethod, amount } = req.body;
        const userId = req.user._id;

        // 1. Verify that the seats are still locked by THIS user
        const lockedSeats = await Seat.find({
            show: showId,
            seatNumber: { $in: seatNumbers },
            status: "Locked",
            lockedBy: userId,
            lockExpiresAt: { $gt: new Date() }
        });

        if (lockedSeats.length !== seatNumbers.length) {
            return res.status(400).json({ message: "Lock expired or invalid for some seats" });
        }

        // 2. Create Booking record
        const show = await Show.findById(showId).populate("movie theatre");
        const booking = new Booking({
            user: userId,
            show: showId,
            movie: show.movie._id,
            theater: show.theatre._id,
            seats: seatNumbers,
            totalPrice: amount,
            status: "Confirmed"
        });

        const savedBooking = await booking.save();

        // 3. Create Payment record
        const payment = new Payment({
            booking: savedBooking._id,
            user: userId,
            amount,
            transactionId,
            paymentMethod,
            status: "Completed"
        });

        await payment.save();

        // 4. Update seats to "Booked" status (and remove lockExpiresAt so TTL doesn't delete them)
        await Seat.updateMany(
            { show: showId, seatNumber: { $in: seatNumbers } },
            {
                status: "Booked",
                $unset: { lockExpiresAt: "" }
            }
        );

        // Update booking with payment reference
        savedBooking.payment = payment._id;
        // Generate a mock QR code (simple string for now)
        savedBooking.qrCode = `TICKET-${savedBooking._id}-${Date.now()}`;
        await savedBooking.save();

        res.status(201).json({
            message: "Booking confirmed",
            booking: savedBooking
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error during booking confirmation" });
    }
};

// @desc    Get user bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
exports.getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate("movie", "title poster")
            .populate("theater", "name city")
            .populate("show", "startTime")
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
