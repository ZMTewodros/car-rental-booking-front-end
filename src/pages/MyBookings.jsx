import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets"; // Assuming 'assets' contains 'calendar_icon_colored' and 'location_icon_colored'
import Title from "../components/Title";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import {motion} from "motion/react"
import CountdownTimer from "./CountdownTimer";
const MyBookings = () => {

  const {axios,user}=useAppContext()
  const [bookings, setBookings,currency] = useState([]);

  const calculateRemainingTime = (expiresAt) => {
  if (!expiresAt) return ""; // Don't show anything if missing

  const expiry = new Date(expiresAt);
  if (isNaN(expiry.getTime())) return ""; // Invalid date

  const now = new Date();
  let diff = expiry - now;

  if (diff <= 0) return "Expired";

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return `${hours}h ${minutes}m remaining`;
};


  const fetchMyBookings = async ()=>{
        try {
            const { data } = await axios.get('/api/bookings/user')
            if (data.success) {
                setBookings(data.bookings)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
          toast.error(error.message)
           
        }
    }

  useEffect(() => {
    user && fetchMyBookings();
  }, [user]);

  return (
    <motion.div initial={{opacity:0,y:30}} 
      animate={{opacity:1,y:0}}
       transition={{duration:0.6}} className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl mx-auto">
      <Title
        title="My Bookings"
        subTitle="View and manage your all car bookings"
        align="left"
      />

      <div className="mt-10">
        {bookings.length > 0 ? (
          bookings.map((booking, index) => (
            <motion.div initial={{opacity:0,y:20}} 
      animate={{opacity:1,y:0}}
       transition={{delay:index*0.1,duration:0.4}}
              key={booking._id}
              className="grid grid-cols-1 md:grid-cols-4 gap-6
              p-6 border border-borderColor rounded-lg mt-5 first:mt-12"
            >
              {/* Car Image + Info (md:col-span-1) */}
              <div className="md:col-span-1">
                <div className="rounded-md overflow-hidden mb-3">
                  <img
  src={booking?.car?.image || assets.placeholder_car}
  alt=""
  className="w-full h-auto aspect-video object-cover"
/>

                </div>
                <p className="text-lg font-medium mt-2">
                 {booking?.car?.brand || "Unknown"} {booking?.car?.model || ""}

                </p>

               <p className="">
  {booking?.car?.year || "—"} • {booking?.car?.category || "—"} • {booking?.car?.location || "Unknown"}
</p>

              </div>

              {/* Booking Details (md:col-span-2) - Rental Period, Pickup Location, Status */}
              <div className="md:col-span-2">
                <div className="flex items-center gap-2">
                  <p className="px-3 py-1.5 bg-light rounded">Booking #{index + 1}</p>
                  <p
                    className={`px-3 py-1 text-xs rounded-full ${
                      booking.status === "confirmed"
                        ? "bg-green-400/15 text-green-600"
                        : "bg-red-400/15 text-red-600"
                    }`}
                  >
                    {booking.status}
                  </p>
                </div>
                
                {booking.status === "confirmed"   && (
     <CountdownTimer expiresAt={booking.expiresAt} />

   )}

   

   

                <div className="flex items-start gap-2 mt-3">
                  <img
                    src={assets.calendar_icon_colored}
                    alt=""
                    className="w-4 h-4 mt-1"
                  />
                  <div>
                    <p className="text-gray-500">Rental Period</p>
                    <p>
                      {booking.pickupDate.split('T')[0]} To {booking.returnDate.split('T')[0]}
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-2 mt-3'>
                  <img
                    src={assets.location_icon_colored}
                    alt=""
                    className='w-4 h-4 mt-1'
                  />
                  <div>
                    <p className='text-gray-500'>Pick-up Location</p>
                    <p>{booking?.car?.location || "Unknown"}</p>
                  </div>
                </div>
              </div> {/* End of md:col-span-2 */}

              {/* Price (md:col-span-1) */}
              <div className='md:col-span-1 flex flex-col justify-between gap-6'>
                <div className='text-sm text-gray-500 text-right'>
                  <p>Total Price</p>
                  <h1 className='text-2xl font-semibold text-primary'>
                     {currency} {booking.price2} ETB | $ {booking.price1}
                  </h1>
                </div>
                <p>Booked on {booking.createdAt.split('T')[0]}</p>
              </div>

            </motion.div> // End of main booking item container
          ))
        ) : (
          <p className="text-center text-gray-500">No bookings found.</p>
        )}
      </div>
    </motion.div>
  );
};

export default MyBookings;
