

export default function wayfarer()
{
    return `
    <!-- Store Page -->
    <div id="app4">
      <header>
        <nav>
          <div class="navLeft">
            <a href="#">
              <div class="wayfarerLogo"></div>
            </a>
          </div>

          <div class="navRight">
            
            <!-- dropdown -->
            <a href="#products" class="dropwdownBtn">
              <p>Products v</p>

              <div class="dropwdownBtn_menu">
                <a href="#">The Game</a>
                <a href="#">Replacements</a>
                <a href="#">Expansions</a>
              </div>
            </a>

            <!-- dropdown -->
            <a href="#products" class="dropwdownBtn">
              <p>Products v</p>

              <div class="dropwdownBtn_menu">
                <a href="#">The Game</a>
                <a href="#">Replacements</a>
                <a href="#">Expansions</a>
              </div>
            </a>

            <a href="#community">Community</a>

            
            <a href="#support" class="navBtn">
              <div class="navBtn_icon"></div>
              
              <p class="navBtn_name">Support</p>
            </a>

            <a href="#signIn" class="navBtn">
              <div class="navBtn_icon"></div>
              
              <p class="navBtn_name">Sign In</p>
            </a>

            <a href="#cart" class="navBtn">
              <div class="navBtn_icon"></div>
  
              <p>Cart Icon</p>
              <p class="navBtn_name">Cart</p>
            </a>

          </div>
        </nav>
      </header>
      
      <main>
        <section class="heroSection">
          <div class="heroSection_left">
            
            <div class="scrollContainer">

              <div class="scrollContainer_content"></div>

            </div>
          </div>

          <div class="heroSection_right">
            <div class="boxArt_IMG"></div>
          </div>
        </section>

        <section class="howToPlay"></section>
      </main>
    </div>
    `;
}