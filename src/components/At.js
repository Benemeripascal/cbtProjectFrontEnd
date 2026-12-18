import React from "react";
import logo from "../assets/img/logo.svg";
import illustration from "../assets/img/illustration-intro.svg";
import avater1 from "../assets/img/avatar-anisha.png";

function Home() {
  return (
    <>
      <nav className="relative container mx-auto m-3 p-6">
        <div className="flex items-center justify-between">
          <div className="pt-2">
            <img src={logo} alt="logo" />
          </div>
          <div className="hidden space-x-6 md:flex">
            <a className="hover:text-veryDarkBlue " href="">
              Pricing
            </a>
            <a href="">Product</a>
            <a href="">ABout us</a>
            <a href="">Career</a>
            <a href="">Commmunity</a>
          </div>
          <a
            className="hidden p-3 px-6 text-white bg-brightRed rounded-full self-baseline hover:bg-brightRedLight md:block"
            href=""
          >
            Get Started
          </a>
        </div>
      </nav>
      {/* hero section */}
      <section id="hero">
        <div className="container flex flex-col-reverse md:flex-row items-center px-6 mx-auto mt-10 space-y-0 md:space-y-0">
          <div className="flex flex-col mb-32 space-y-12 md:w-1/2 ">
            <h1 className="max-w-md text-4xl font-bold text-center md:text-5xl md:text-left">
              Bring everyone together to build better products
            </h1>
            <p className="max-w-sm text-center text-darkGrayishBlue md:text-left ">
              Manage makes it simple for software teams to plan day-to-day tasks
              while keeping the larger team goals in view.
            </p>
            <div className="flex justify-center md:justify-start">
              <a
                href=""
                className="p-3 px-6 pt-2 text-white bg-brightRed rounded-full baseline hover:bg-brightRedLight"
              >
                Get Started
              </a>
            </div>
          </div>
          <div class="md:w-1/2">
            <img src={illustration} alt="" />
          </div>
        </div>
      </section>
      <section id="features">
        <div className="container flex flex-col px-4 mx-auto mt-10 space-y-12 md:space-y-0 md:flex-row">
          <div class="flex flex-col space-y-12 md:w-1/2">
            <h2 class="max-w-md text-4xl font-bold text-center md:text-left">
              What's different about Manage?
            </h2>
            <p class="max-w-sm text-center text-darkGrayishBlue md:text-left">
              Manage provides all the functionality your team needs, without the
              complexity. Our software is tailor-made for modern digital product
              teams.
            </p>
          </div>
          <div className="flex flex-col space-y-8 md:w-1/2">
            {/* list items1 */}
            <div className="flex flex-col space-y-3 md:space-y-0 md:space-x-6 md:flex-row">
              <div className="rounded-l-full bg-brightRedSupLight md:bg-transparent">
                <div className="items-center flex space-x-2">
                  <div className="px-4 py-2 text-white rounded-full md:py-1 bg-brightRed">
                    1
                  </div>
                  <h3 className="text-base font-bold  md:hidden">
                    Track Company wide Progress
                  </h3>
                </div>
              </div>
              <div>
                <h3 class="hidden mb-4 text-lg font-bold md:block">
                  Track company-wide progress
                </h3>
                <p class="text-darkGrayishBlue">
                  See how your day-to-day tasks fit into the wider vision. Go
                  from tracking progress at the milestone level all the way down
                  to the smallest of details. Never lose sight of the bigger
                  picture again.
                </p>
              </div>
            </div>
            {/* list items1 */}
            <div className="flex flex-col space-y-3 md:space-y-0 md:space-x-6 md:flex-row">
              <div className="rounded-l-full bg-brightRedSupLight md:bg-transparent">
                <div className="items-center  flex space-x-2 justify-center">
                  <div className=" px-4 py-2 text-white rounded-full md:py-1 bg-brightRed">
                    1
                  </div>
                  <h3 className="text-base font-bold  md:hidden">
                    Track Company wide Progress
                  </h3>
                </div>
              </div>
              <div>
                <h3 class="hidden mb-4 text-lg font-bold md:block">
                  Track company-wide progress
                </h3>
                <p class="text-darkGrayishBlue">
                  See how your day-to-day tasks fit into the wider vision. Go
                  from tracking progress at the milestone level all the way down
                  to the smallest of details. Never lose sight of the bigger
                  picture again.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* testimonia */}
      <section id="section">
        <div className="max-w-6xl px-5, mx-auto mt-32 text-center">
          <h2 className=" text-3xl  md:text-4xl font-bold text-center">
            What's Different ABout Manage?
          </h2>
          <div className="flex flex-col mt-24 md:flex-row md:space-x-6">
            <div className="flex flex-col items-center p-6 space-y-3 bg-veryLightGray md:w-1/3 rounded-lg">
              <img src={avater1} className="w-16 -mt-14" alt="" />
              <h5 className="text-lg font-bold">Anisha</h5>
              <p className="text-sm text-darkGrayishBlue">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Officia, accusamus! Lorem, ipsum dolor sit amet consectetur
                adipisicing elit. Voluptate eaque, dignissimos corrupti facilis
                labore quas.
              </p>
            </div>

            <div className="hidden  flex-col items-center p-6 space-y-3 bg-veryLightGray md:w-1/3 rounded-lg md:flex">
              <img src={avater1} className="w-16 -mt-14" alt="" />
              <h5 className="text-lg font-bold">Anisha</h5>
              <p className="text-sm text-darkGrayishBlue">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Officia, accusamus! Lorem, ipsum dolor sit amet consectetur
                adipisicing elit. Voluptate eaque, dignissimos corrupti facilis
                labore quas.
              </p>
            </div>

            <div className="hidden flex-col items-center p-6 space-y-3 bg-veryLightGray md:w-1/3 rounded-lg md:flex">
              <img src={avater1} className="w-16 -mt-14" alt="" />
              <h5 className="text-lg font-bold">Anisha</h5>
              <p className="text-sm text-darkGrayishBlue">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Officia, accusamus! Lorem, ipsum dolor sit amet consectetur
                adipisicing elit. Voluptate eaque, dignissimos corrupti facilis
                labore quas.
              </p>
            </div>
          </div>
          <div className="mt-14">
            <a
              href=""
              className="p-3 px-6 pt-2 text-white bg-brightRed rounded-full baseline hover:bg-brightRedLight"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>
      {/* call to action */}

      <section id="cta" class="bg-brightRed mt-7">
        <div class="container flex flex-col items-center justify-between px-6 py-24 mx-auto space-y-12 md:py-12 md:flex-row md:space-y-0">
          <h2 class="text-5xl font-bold text-center text-white md:text-4xl md:max-w-xl md:text-left">
            Simplify how your team works today
          </h2>

          <div>
            <a
              href="#"
              class="p-3 px-6 pt-2 text-brightRed bg-white rounded-full shadow-2xl baseline hover:bg-gray-900"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
