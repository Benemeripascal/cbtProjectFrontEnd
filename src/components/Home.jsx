import React from "react";
import heroImg from "../assets/image/img_1.png";
import leave from "../assets/image/leave.png";
import t3 from "../assets/image/images_3.jpeg";
import images_1002 from "../assets/image/images_1002.jpeg";
import img_7 from "../assets/image/img_7.png";
import img_2 from "../assets/image/img_2.jpeg";
import img_4 from "../assets/image/img_4.jpeg";
import img_5 from "../assets/image/img_5.jpeg";
import img_3 from "../assets/image/img_3.jpeg";

function Home() {
  return (
    <>
      {/* nav bar */}
      <div className="bg-bgDarkred">
        <div className="container  mx-auto p-6 bg-bgDarkred">
          <div className="flex items-center justify-between">
            <h3 className="text-red-700 font-bold text-2xl">
              Hungry <span className="text-white">Man</span>
            </h3>
            <ul className="hidden md:flex  text-white  gap-5 text-">
              <a href="">Home</a>
              <a href="">HOt Deals</a>
              <a href="">Blog</a>
              <a href="">contact us</a>
            </ul>

            <a
              href=""
              className="p-2 px-6 bg-brightRed rounded-full self-baseline text-white  hover:bg-brightRedLight "
            >
              Cart
            </a>
          </div>
        </div>
      </div>
      {/* hero section */}

      {/* add cart section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-[75%_1fr]  gap-2.5 my-9">
          <div>
            <div className="flex gap-2.5">
              <img className="w-25 h-25 object-cover rounded-3xl" src={img_3} alt="" />
              <div className="w-full flex justify-between  ">
                <div className="">
                  <h3 className="text-gray-500 text-sm font-bold"> Burger</h3>
                  <h1 className="md:text-[15px] font-bold">
                    Classic smash Burger
                  </h1>
              
                  <div className="flex gap-2 mt-2 items-center justify-between w-full">
                    <h3 className="font-semibold text-[17px]">Quantity:</h3>
                    <div className="flex gap-3 items-center justify-between border-2 p-0  rounded-full font-semibold ">
                      <button className="bg-brightRedSupLight p-1.5 flex justify-center items-center rounded-full text-[8px] ">
                        <i className="font-extrabold text-[9px] hover:cursor-pointer fa fa-plus"></i>
                      </button>
                      <span>2</span>
                      <button className="bg-brightRedSupLight flex justify-center items-center p-1.5 rounded-full text-[8px]">
                        <i className=" font-extrabold text-[9px] hover:cursor-pointer fa fa-minus"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex self-center items-center gap-2.5 ">
                  <div className="text-right">
                    <h4 className="font-bold text-[18px]">$ 3.5</h4>
                    <p>
                      $2.5 <span className="text-red-500">50% off</span>
                    </p>
                  </div>
                  <div className="font-bold text-red-500 hover:cursor-pointer">
                    <i className="fa fa-trash"></i>
                  </div>
                </div>
              </div>
              {/* <div className="flex w-[800px]">
              <div className="">
                <h3 className="text-gray-500 text-sm font-bold"> Burger</h3>
                <h1 className="md:text-[23px] font-semibold">
                  Classic smash Burger
                </h1>
                <div className="hidden sm:flex gap-2 mt-2">
                  <p className="px-1.5 py-1 text-[12px] rounded-sm font-semibold  text-white  bg-gray-800">
                    Vegetable
                  </p>
                  <p className="px-1.5 py-1 text-[12px] rounded-sm font-semibold  text-white  bg-gray-800">
                    Soup
                  </p>
                  <p className="px-1.5 py-1 text-[12px] rounded-sm font-semibold  text-white  bg-gray-800">
                    Salad
                  </p>
                </div>
                <div className="flex gap-2 mt-2 items-center">
                  <h3 className="font-semibold text-[17px]">Quantity:</h3>
                  <div className="flex gap-7 items-center border-2 p-1.5  rounded-full font-semibold">
                    <button className="bg-brightRedSupLight p-1.5 rounded-full text-[8px]">
                      <i className="fa fa-plus"></i>
                    </button>
                    <span>2</span>
                    <button className="bg-brightRedSupLight p-1.5 rounded-full text-[8px]">
                      <i className="fa fa-minus"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex gap-5 justify-center items-center self-center">
                <div className="text-right">
                  <h4 className="font-bold text-[18px]">$ 3.5</h4>
                  <p>
                    $2.5 <span className="text-red-500">50% off</span>
                  </p>
                </div>
                <div className="font-bold text-red-500 hover:cursor-pointer">
                  <i className="fa fa-trash"></i>
                </div>
              </div>
            </div> */}
            </div>
            
          </div>

          <div className="bg-red-50 rounded-sm flex-1">6565</div>
        </div>
      </section>

      <section className="service mb-40">
        <div className="container mx-auto space-x-12 px-6">
          <div className="text-center w-full mt-27">
            <p className="text-red-500 font-semibold">Food Showcase</p>
            <h2 className="text-3xl md:text-4xl font-bold text-center">
              Make a<span className="text-red-500"> Reservation</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 grid-flow-dense grid-rows-[repeat(2,215px)]    mt-5 gap-4">
            <div
              class=" rounded-[10px] overflow-hidden md:row-span-3  relative group"
              data-image="/vendor/image/img_6.jpeg"
              data-title="Jellof yam"
              data-cat="Yam"
              data-price="$14.99"
              data-old="$18.99"
              data-rating="4.9"
              data-reviews="128"
              data-cal="620"
              data-time="12"
              data-desc="Double smashed patty, cheddar cheese, caramelized onions, house pickles and our legendary special sauce. Made fresh to order on a toasted brioche bun."
              data-tags="Spicy,Bestseller,Beef"
            >
              <img
                src={img_5}
                alt=""
                srcset=""
                className="w-full h-full object-cover transition-[0.5s] group-hover:scale-[1.09]"
              />
              <div class="g-footer absolute inset-0 p-4.5 flex items-end text-white opacity-0 hover:opacity-100">
                <span>
                  <i class="fa fa-expand"></i> Gourmet burger
                </span>
              </div>
            </div>
            <div
              class="relative rounded-[10px] overflow-hidden  group"
              id="nd"
              data-image="/vendor/image/Meat Pie.jpeg"
              data-title="Chicken pie"
              data-cat="Pie"
              data-price="$19.99"
              data-old="$24.99"
              data-rating="4.8"
              data-reviews="95"
              data-cal="480"
              data-time="18"
              data-desc="San Marzano tomatoes, fresh buffalo mozzarella, fragrant basil leaves, drizzled with Italian truffle oil on a hand-stretched sourdough base."
              data-tags="Vegetarian,New,Italian"
            >
              <img
                src={img_4}
                alt=""
                srcset=""
                className="w-full h-full object-cover transition-[0.5s] group-hover:scale-[1.09]"
              />
              <div class="g-footer absolute inset-0 p-4.5 flex items-end text-white opacity-0 hover:opacity-100">
                <span>
                  <i class="fa fa-expand"></i> Gourmet burger
                </span>
              </div>
            </div>
            <div
              class="relative rounded-[10px] overflow-hidden group"
              data-image="/vendor/image/img_3.jpeg"
              data-title="Chicken pie"
              data-cat="Pie"
              data-price="$19.99"
              data-old="$24.99"
              data-rating="4.8"
              data-reviews="95"
              data-cal="480"
              data-time="18"
              data-desc="San Marzano tomatoes, fresh buffalo mozzarella, fragrant basil leaves, drizzled with Italian truffle oil on a hand-stretched sourdough base."
              data-tags="Vegetarian,New,Italian"
            >
              <img
                src={img_3}
                alt=""
                srcset=""
                className="w-full h-full object-cover transition-[0.5s] group-hover:scale-[1.09]"
              />

              {/* <div
                        class="absolute text-white text-center w-full p-1.5 left-[50%] bottom-0 bg-bgDarkred rounded-xl translate-x-[-50%]">
                        <h3 className="font-bold">shawama 3</h3>
                    </div> */}
              <div class="g-footer absolute inset-0 p-4.5 flex items-end text-white opacity-0 hover:opacity-100">
                <span>
                  <i class="fa fa-expand"></i> Gourmet burger
                </span>
              </div>
            </div>
            <div
              class="relative rounded-[10px] overflow-hidden  group"
              data-image="/vendor/image/img_4.jpeg"
              data-title="Classic Smash Burge"
              data-cat="Burger"
              data-price="$19.99"
              data-old="$24.99"
              data-rating="4.8"
              data-reviews="95"
              data-cal="480"
              data-time="18"
              data-desc="San Marzano tomatoes, fresh buffalo mozzarella, fragrant basil leaves, drizzled with Italian truffle oil on a hand-stretched sourdough base."
              data-tags="Vegetarian,New,Italian"
            >
              <img
                src={img_2}
                alt=""
                srcset=""
                className="w-full h-full object-cover transition-[0.5s] group-hover:scale-[1.09]"
              />
              <div class="g-footer absolute inset-0 p-4.5 flex items-end text-white opacity-0 hover:opacity-100">
                <span>
                  <i class="fa fa-expand"></i> Gourmet burger
                </span>
              </div>
            </div>

            <div
              class=" rounded-[10px] overflow-hidden  relative group"
              data-image="/vendor/image/img_6.jpeg"
              data-title="Jellof yam"
              data-cat="Yam"
              data-price="$14.99"
              data-old="$18.99"
              data-rating="4.9"
              data-reviews="128"
              data-cal="620"
              data-time="12"
              data-desc="Double smashed patty, cheddar cheese, caramelized onions, house pickles and our legendary special sauce. Made fresh to order on a toasted brioche bun."
              data-tags="Spicy,Bestseller,Beef"
            >
              <img
                src={heroImg}
                alt=""
                srcset=""
                className="w-full h-full object-cover transition-[0.5s] group-hover:scale-[1.09]"
              />
              <div class="g-footer absolute inset-0 p-4.5 flex items-end text-white opacity-0 hover:opacity-100">
                <span>
                  <i class="fa fa-expand"></i> Gourmet burger
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-red-500 py-20 px-0">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <span className="text-gray-50 font-semibold text-[1.39rem]">
              Stay Connected
            </span>
            <h2 className="textp text-white font-semibold">
              Subscribe &amp; Get Exclusive
              <span className="text-yellow-400"> Deals</span>
            </h2>
            <p className="text-gray-300">
              Get 15% off your first order plus early access to new menu items
            </p>
            <form
              action=""
              class=" flex flex-col md:flex-row  mx-auto gap-2.5 items-center md:max-w-140"
            >
              <input
                class=" w-full flex-1 py-3.5 px-5.5 text-[#333] outline-none border-none rounded-[50px] bg-white"
                type="email"
                placeholder="Enter your email address"
              />
              <button class="shrink-0 text-black bg-amber-400  py-2 px-4 rounded-[50px] font-semibold max-md:w-full">
                <i class="fa fa-paper-plane "></i>Subcribe
              </button>
            </form>
            <p className="text-white text-[1.1rem]">
              <i class="fa fa-lock me-2"></i>No spam, unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-bgDarkred py-10 px-4 text-white">
        <div className="container mx-auto px-4">
          <div class="grid md:grid-cols-3 gap-4 items-center justify-center">
            <div class="">
              <div class="footer-header">
                <h3 class="mb-4 font-semibold text-3xl">Hungry Man</h3>
                <p className="text-[19px]">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Harum, delectus quae assumenda optio
                </p>
                <div class="flex gap-4 mt-3">
                  <p className="py-2.75 px-3 bg-red-500 rounded-xl hover:bg-white group transition-[0.5s]">
                    <i class="fa fa-facebook group-hover:text-white"></i>
                  </p>
                  <p className="py-2.75 px-3 bg-red-500 rounded-xl hover:bg-white group transition-[0.5s]">
                    <i class="fa fa-twitter"></i>
                  </p>
                  <p className="py-2.75 px-3 bg-red-500 rounded-xl hover:bg-white group transition-[0.5s]">
                    <i class="fa fa-instagram"></i>
                  </p>
                </div>
              </div>
            </div>

            <div class="footer-contact">
              <h3 class="">Contact</h3>
              <h4 class="">Address</h4>
              <p>New Owerri world bank Area A</p>
              <h4>Phone</h4>
              <p>094344344344</p>
            </div>

            <div class="footer-reservation">
              <h3 class="mb-4">
                <span>Online</span>Reservation
              </h3>
              <h4 class="m-0">Call us on</h4>
              <p className="mb-6">+2347038050282</p>
              <button className="bg-red-500 text-white pt-2 rounded-xl self-baseline p-3  transform transition-[0.3s] active:-translate-y-btnTranslate active:scale-[0.88]">
                Book a Table
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Home;
