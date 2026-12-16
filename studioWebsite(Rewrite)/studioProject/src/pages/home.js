

export default function home()
{
    return `
    <main class="homePage">
      <section class="heroSection center">
        <div class="heroIMGContainer">
          <div class="containerTag">- BOARD GAME STUDIO -</div>

          <div class="heroIMG"></div>

          <p class="heroDesc">B&J-Cubed Games is a small, independent board game studio made up of four creators: Ben Fox, Jacob Fox, and Julian Banks. The studio brings together game design, writing, art, and programming to create tabletop experiences.</p>
        </div>
      </section>  

      <section class="teamSection center">
        <div class="sectionHeaderContainer">
          <div class="sectionHeader">Meet The Team</div>

          <a href="#team">Learn More →</a>
        </div>

        <div class="sectionContent">
          <div class="dottedLine"></div>

          <div class="teamCardContainer">
            
            <div class="teamCard">
              <div class="teamCard_circle ben_bgColor"></div>

              <div class="teamCard_content">
                <div class="teamCard_photo ben_bgColor">Photo Coming Soon</div>

                <p class="teamCard_name">Ben Fox</p>
                <p class="teamCard_role ben_txtColor">PRESIDENT</p>

                <p class="teamCard_subRole">Game Designer • Game Writer • Play Tester</p>
                
                <p class="teamCard_desc">Coming Soon...</p>
              </div>
            </div>

            <div class="teamCard">
              <div class="teamCard_circle jacob_bgColor"></div>

              <div class="teamCard_content">
                <div class="teamCard_photo jacob_bgColor">Photo Coming Soon</div>

                <p class="teamCard_name">Jacob Fox</p>
                <p class="teamCard_role jacob_txtColor">GAME DESIGNER</p>

                <p class="teamCard_subRole">Game Designer • Game Writer • Play Tester</p>
                
                <p class="teamCard_desc">Coming Soon...</p>
              </div>
            </div>

            <div class="teamCard">
              <div class="teamCard_circle julian_bgColor"></div>

              <div class="teamCard_content">
                <div class="teamCard_photo julian_bgColor">Photo Coming Soon</div>

                <p class="teamCard_name">Julian Banks</p>
                <p class="teamCard_role julian_txtColor">GAME DESIGNER</p>

                <p class="teamCard_subRole">Game Writer • Play Tester • Marketer</p>
                
                <p class="teamCard_desc">Game designer and writer with a passion for TTRPGs and strategy games.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    `;
}