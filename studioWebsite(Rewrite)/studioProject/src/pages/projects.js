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

                    <div class="projectLogo">
                        <p>Project Logo</p>
                    </div>
                </div>

                <a href="#">Learn More →</a>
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
                    <div class="progressBarCard_progressBarContainer">
                        <div class="progressBarCard_progressBarBG">
                            <div class="progressBarCard_progressBarMeter completedMeter"></div>
                        </div>
                    </div>

                    <div class="progressBarCard_header">
                        <div class="progressBarCard_title">Alpha Build</div>
                        <div class="progressBarCard_tag completedTag">COMPLETED</div>
                    </div>

                    <div class="progressBarCard_desc">We defined Wayfarer's core idea, finalized its name, and assigned roles across the team.</div>
                </div>

                <!-- Beta -->
                <div class="progressBarCard">
                    <div class="progressBarCard_progressBarContainer">
                        <div class="progressBarCard_progressBarBG">
                            <div class="progressBarCard_progressBarMeter completedMeter"></div>
                        </div>
                    </div>

                    <div class="progressBarCard_header">
                        <div class="progressBarCard_title">Beta Build</div>
                        <div class="progressBarCard_tag completedTag">COMPLETED</div>
                    </div>

                    <div class="progressBarCard_desc">We built the first gameplay loop and character sheet, then put core mechanics like time, movement, exhaustion, inventory, and food and water to the test.</div>
                </div>

                <!-- Prime -->
                <div class="progressBarCard">
                    <div class="progressBarCard_progressBarContainer">
                        <div class="progressBarCard_progressBarBG">
                            <div class="progressBarCard_progressBarMeter completedMeter"></div>
                        </div>
                    </div>

                    <div class="progressBarCard_header">
                        <div class="progressBarCard_title">Prime Build</div>
                        <div class="progressBarCard_tag completedTag">COMPLETED</div>
                    </div>

                    <div class="progressBarCard_desc">With a playable beta build in hand, we're refining balance, polishing the rules, and building out the companion app and website.</div>
                </div>

                <!-- Launch Version 0.1 -->
                <div class="progressBarCard">
                    <div class="progressBarCard_progressBarContainer">
                        <div class="progressBarCard_progressBarBG">
                            <div class="progressBarCard_progressBarMeter currentMeter"></div>
                        </div>
                    </div>

                    <div class="progressBarCard_header">
                        <div class="progressBarCard_title">Launch</div>
                        <div class="progressBarCard_tag completedTag">COMPLETED</div>
                    </div>

                    <div class="progressBarCard_desc"></div>
                </div>
                </div>
            </div>

            <!-- Road Map Container: Finished, Now, Next, later -->
            <div class="roadMapCardContainer">

                <!-- Finished -->
                <div class="roadMapCard julian_borderColor">
                    <div class="roadMapCard_header">
                        <p class="roadMapCard_title">Finished</p>
                        <p class="roadMapCard_desc">This a culmination of what we finished.</p>
                    </div>

                    <div class="roadMapCard_content">
                        <div class="roadMapEntry">
                            <p class="roadMapEntry_title">Placeholder</p>

                            <p class="roadMapEntry_desc">Ut laboris cillum mollit cupidatat consequat dolor deserunt labore minim Lorem enim. Pariatur fugiat amet adipisicing dolor eu in magna ullamco aute reprehenderit do id laboris non.</p>
                        </div>

                        <div class="roadMapEntry">
                            <p class="roadMapEntry_title">Placeholder</p>

                            <p class="roadMapEntry_desc">Ut laboris cillum mollit cupidatat consequat dolor deserunt labore minim Lorem enim. Pariatur fugiat amet adipisicing dolor eu in magna ullamco aute reprehenderit do id laboris non.</p>
                        </div>
                    </div>
                </div>

                <!-- Now -->
                <div class="roadMapCard orange_borderColor">
                    <div class="roadMapCard_header">
                        <p class="roadMapCard_title">Now</p>
                        <p class="roadMapCard_desc">What we're working on currently.</p>
                    </div>

                    <div class="roadMapCard_content">
                        <div class="roadMapEntry">
                            <p class="roadMapEntry_title"></p>

                            <p class="roadMapEntry_desc"></p>
                        </div>
                    </div>
                </div>

                <!-- Next -->
                <div class="roadMapCard ben_borderColor">
                    <div class="roadMapCard_header">
                        <p class="roadMapCard_title">Next</p>
                        <p class="roadMapCard_desc">What's we'll be working after finishing up current tasks.</p>
                    </div>

                    <div class="roadMapCard_content">
                        <div class="roadMapEntry">
                            <p class="roadMapEntry_title"></p>

                            <p class="roadMapEntry_desc"></p>
                        </div>
                    </div>
                </div>

                <!-- Later -->
                <div class="roadMapCard now_borderColor">
                    <div class="roadMapCard_header">
                        <p class="roadMapCard_title">Later</p>
                        <p class="roadMapCard_desc">Work we've backlogged or pushed back due to being set as a low priority.</p>
                    </div>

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

                <div class="progressUpdateCard">
                    <div class="progressUpdateCard_IMG">Photo Coming Soon</div>

                    <div class="progressUpdateCard_header">
                        <p class="progressUpdateCard_date">Dec. 16 2026 (Wed.)</p>
                        <p class="progressUpdateCard_title">#4 Launch</p>
                    </div>

                    <div class="progressUpdateCard_content">
                        <div class="progressUpdateCard_entry">
                            <p class="progressUpdateCard_category">Programming</p>

                            <p class="progressUpdateCard_desc">Dolor dolor id aute in. Cupidatat adipisicing anim proident labore Lorem voluptate nisi minim laborum magna. Veniam est duis Lorem ad. Enim tempor voluptate ipsum dolor velit veniam. Ut ex ex tempor cupidatat aliquip.</p>
                        </div>
                    </div>
                </div>

                <div class="progressUpdateCard">
                    <div class="progressUpdateCard_IMG">Photo Coming Soon</div>

                    <div class="progressUpdateCard_header">
                        <p class="progressUpdateCard_date">Dec. 16 2026 (Wed.)</p>
                        <p class="progressUpdateCard_title">#4 Launch</p>
                    </div>

                    <div class="progressUpdateCard_content">
                        <div class="progressUpdateCard_entry">
                            <p class="progressUpdateCard_category">Programming</p>

                            <p class="progressUpdateCard_desc">Dolor dolor id aute in. Cupidatat adipisicing anim proident labore Lorem voluptate nisi minim laborum magna. Veniam est duis Lorem ad. Enim tempor voluptate ipsum dolor velit veniam. Ut ex ex tempor cupidatat aliquip.</p>
                        </div>
                    </div>
                </div>

                <div class="progressUpdateCard">
                    <div class="progressUpdateCard_IMG">Photo Coming Soon</div>

                    <div class="progressUpdateCard_header">
                        <p class="progressUpdateCard_date">Dec. 16 2026 (Wed.)</p>
                        <p class="progressUpdateCard_title">#4 Launch</p>
                    </div>

                    <div class="progressUpdateCard_content">
                        <div class="progressUpdateCard_entry">
                            <p class="progressUpdateCard_category">Programming</p>

                            <p class="progressUpdateCard_desc">Dolor dolor id aute in. Cupidatat adipisicing anim proident labore Lorem voluptate nisi minim laborum magna. Veniam est duis Lorem ad. Enim tempor voluptate ipsum dolor velit veniam. Ut ex ex tempor cupidatat aliquip.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>
    `;
}
