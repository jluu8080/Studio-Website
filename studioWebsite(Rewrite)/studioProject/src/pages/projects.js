export default function projects()
{

    //   <!-- c&p the currentProgressSection -->
    //   <!-- Maybe rework it for more projects? -->

    //   <!-- Add-on Section for currentProgressSection -->
    
    return `
    <main class="projectPage">
        <section class="currentProgressSection">
            <div class="sectionHeaderContainer">
                <div class="sectionHeader">
                <p>Current Project: </p>

                <div class="projectLogo"></div>
                </div>

                <a href="#team">Learn More</a>
            </div>

            <div class="sectionDescContainer">
                <p class="sectionSubTitle">Phases</p>
                
                <p class="sectionDesc">Every game starts as an idea, but turning it into something people can sit down and play takes time, testing, and a lot of revisions. At B&J-Cubed Games, we build Wayfarer in phases, so each step gives us a solid foundation for the next. Here's where we've been and where we're headed.</p>
            </div>

            <div class="sectionContent">
                <p class="sectionSubTitle">Our Progress:</p>

                <div class="progressBarContainer">

                <!-- Alpha -->
                <div class="progressBarCard">
                    <div class="progressBarCard_progressBar"></div>

                    <div class="progressBarCard_title"></div>

                    <div class="progressBarCard_tag"></div>

                    <div class="progressBarCard_desc"></div>
                </div>

                <!-- Beta -->
                <div class="progressBarCard">
                    <div class="progressBarCard_progressBar"></div>

                    <div class="progressBarCard_title"></div>

                    <div class="progressBarCard_tag"></div>

                    <div class="progressBarCard_desc"></div>
                </div>

                <!-- Prime -->
                <div class="progressBarCard">
                    <div class="progressBarCard_progressBar"></div>

                    <div class="progressBarCard_title"></div>

                    <div class="progressBarCard_tag"></div>

                    <div class="progressBarCard_desc"></div>
                </div>

                <!-- Launch Version 0.1 -->
                <div class="progressBarCard">
                    <div class="progressBarCard_progressBar"></div>

                    <div class="progressBarCard_title"></div>

                    <div class="progressBarCard_tag"></div>

                    <div class="progressBarCard_desc"></div>
                </div>
                </div>
            </div>

            <div class="roadMapCardContainer">

                <!-- Finished -->
                <div class="roadMapCard">
                    <p class="roadMapCard_title">Finished</p>

                    <div class="roadMapCard_content">
                        <div class="roadMapEntry">
                            <p class="roadMapEntry_title"></p>

                            <p class="roadMapEntry_desc"></p>
                        </div>
                    </div>
                </div>

                <!-- Now -->
                <div class="roadMapCard">
                    <p class="roadMapCard_title">Now</p>

                    <div class="roadMapCard_content">
                        <div class="roadMapEntry">
                        <p class="roadMapEntry_title"></p>

                        <p class="roadMapEntry_desc"></p>
                        </div>
                    </div>
                </div>

                <!-- Next -->
                <div class="roadMapCard">
                    <p class="roadMapCard_title">Next</p>

                    <div class="roadMapCard_content">
                        <div class="roadMapEntry">
                        <p class="roadMapEntry_title"></p>

                        <p class="roadMapEntry_desc"></p>
                        </div>
                    </div>
                </div>

                <!-- Later -->
                <div class="roadMapCard">
                    <p class="roadMapCard_title">Later</p>

                    <div class="roadMapCard_content">
                        <div class="roadMapEntry">
                        <p class="roadMapEntry_title"></p>

                        <p class="roadMapEntry_desc"></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div class="sectionSeparatorLine"></div>

        <section class="progressUpdatesSection">
            <div class="sectionDescContainer">
                <p class="sectionSubTitle">Progress Updates</p>
                
                <p class="sectionDesc">Making a board game is a journey of its own, and we want you along for the ride. Our progress updates take you behind the scenes of our project's development, from early ideas and first playtests to new features and design changes. Check back here for the latest news from the B&J-Cubed Games team.</p>
            </div>

            <div class="progressUpdatesCardContainer">

                <div class="pogressUpdateCard">
                    <div class="progressUpdateCard_IMG"></div>

                    <p class="progressUpdateCard_date"></p>

                    <p class="progressUpdateCard_title"></p>

                    <div class="progressUpdateCard_content">

                    </div>
                </div>
            </div>
        </section>
    </main>
    `;
}
