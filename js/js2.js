/* ============================== Inside ============================ */
const portfolio = document.querySelector(".portfolio"),
      portfolioList = portfolio.querySelectorAll("a"),
      totalportfolioList = portfolioList.length,
      allSection2 = document.querySelectorAll(".section"),
      totalSection = allSection2.length;
      for(let i=0; i<totalportfolioList; i++)
      {
          const a = portfolioList[i].querySelector("a");
          a.addEventListener("click", function()
          {
              removeBackSection();
              for(let j=0; j<totalportfolioList; j++)
              {
                  if(portfolioList[j].querySelector("a").classList.contains("active"))
                  {
                      addBackSection(j);
                     // allSection[j].classList.add("back-section");
                  }
                  portfolioList[j].querySelector("a").classList.remove("active");
              }
              this.classList.add("active")
              showSection(this);
              if(window.innerWidth < 1200)
              {
                  asideSectionTogglerBtn();
              }
          })
      }
      function removeBackSection()
      {
        for(let i=0; i<totalSection; i++)
        {
            allSection[i].classList.remove("back-section");
        }   
      }
      function addBackSection(num)
      {
        allSection[num].classList.add("back-section");
      }
      function showSection(element)
      {
          for(let i=0; i<totalSection; i++)
          {
              allSection[i].classList.remove("active");
          }
          const target = element.getAttribute("href").split("#")[1];
          document.querySelector("#" + target).classList.add("active")
      }
      function updateportfolio(element)
      {
          for(let i=0; i<totalportfolioList; i++)
          {
              portfolioList[i].querySelector("a").classList.remove("active");
              const target = element.getAttribute("href").split("#")[1];
              if(target === portfolioList[i].querySelector("a").getAttribute("href").split("#")[1])
              {
                portfolioList[i].querySelector("a").classList.add("active");
              }
          }
      }
      document.querySelector(".hire-me").addEventListener("click", function()
      {
          const sectionIndex = this.getAttribute("data-section-index");
          //console.log(sectionIndex);
          showSection(this);
          updateportfolio(this);
          removeBackSection();
          addBackSection(sectionIndex);
      })
      const portfolioTogglerBtn = document.querySelector(".portfolio-toggler"),
            aside = document.querySelector(".aside");
            portfolioTogglerBtn.addEventListener("click", () => 
            {
                asideSectionTogglerBtn();
            })
            function asideSectionTogglerBtn()
            {
                aside.classList.toggle("open");
                portfolioTogglerBtn.classList.toggle("open");
                for(let i=0; i<totalSection; i++ )
                {
                    allSection[i].classList.toggle("open");
                }
            }