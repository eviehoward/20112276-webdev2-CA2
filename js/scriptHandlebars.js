const defaultComics = [
    {
        title: "The Amazing Spider-Man",
        volumes: [
            {
                number: 1,
                startDate: "1963-03-01",
                endDate: "1998-11-01",
                issues: 442,
                annuals: 31
            },
            {
                number: 2,
                startDate: "1999-01-01",
                endDate: "2003-11-01",
                issues: 53,
                annuals: 3
            },
            {
                number: 1.1,
                startDate: "2003-12-01",
                endDate: "2014-02-01",
                issues: 222,
                annuals: 3
            },
            {
                number: 3,
                startDate: "2014-06-01",
                endDate: "2015-10-01",
                issues: 28,
                annuals: 1
            },
            {
                number: 4,
                startDate: "2015-12-01",
                endDate: "2017-09-01",
                issues: 38,
                annuals: 1
            },
            {
                number: 5,
                startDate: "2018-07-01",
                endDate: "2022-03-01",
                issues: 104,
                annuals: 1
            },
            {
                number: 6,
                startDate: "2022-04-01",
                endDate: "2025-05-01",
                issues: 72,
                annuals: 2
            },
            {
                number: 7,
                startDate: "2025-05-01",
                endDate: "",
                issues: 22,
                annuals: 1
            }
        ],
        ongoing: true,
        mainCharacter: {
            name: "Spider-Man",
            alias: "Peter Parker"
        },
        supportingCast: ["Mary Jane Watson", "Aunt May", "Harry Osborn", "J. Jonah Jameson", "Gwen Stacey"],
        creators: [
            {
                name: "Stan Lee",
                description:
                    "Stan Lee was a famous American comic book writer, editor, publisher and producer. Some of his most famous characters include Spider-Man, the Hulk, Iron Man, Doctor Doom, and the Fantastic Four. "
            },
            {
                name: "Jack Kirby",
                description:
                    "Jack Kirby was a famous American comic book artist. Some of his most famous creations include Captain America, Thor, The Hulk, Iron-Man, Black Panther, the Fantastic Four, and the X-Men."
            }
        ],
        coverImage: "images/theamazingspiderman.webp"
    },
    {
        title: "Ultimate Spider-Man",
        volumes: [
            {
                number: 1,
                startDate: "2000-10-01",
                endDate: "2014-06-01",
                issues: 135,
                annuals: 1
            },
            {
                number: 2,
                startDate: "2009-10-01",
                endDate: "2011-08-01",
                issues: 26,
                annuals: 0
            },
            {
                number: 3,
                startDate: "2024-03-01",
                endDate: "",
                issues: 24,
                annuals: 0
            }
        ],
        ongoing: true,
        mainCharacter: {
            name: "Spider-Man",
            alias: "Peter Parker"
        },
        supportingCast: ["Mary Jane Watson", "Gwen Stacey", "Aunt May", "Norman Osborn", "Kitty Pryde", "Nick Fury"],
        creators: [
            {
                name: "Brian Michael Bendis",
                description:
                    "Brian Michael Bendis is an American comic book author and artist. He is best known for his role in rebooting the Marvel universe in the early 2000s, which became the basis for the MCU. He co-created the characters Riri Williams, Miles Morales, and Jessica Jones."
            }
        ],
        coverImage: "images/ultimatespiderman.webp"
    },
    {
        title: "Fantastic Four",
        volumes: [
            {
                number: 1,
                startDate: "1961-11-01",
                endDate: "2015-06-01",
                issues: 545,
                annuals: 27
            },
            {
                number: 2,
                startDate: "1996-11-01",
                endDate: "2014-03-01",
                issues: 29,
                annuals: 0
            },
            {
                number: 3,
                startDate: "1998-01-01",
                endDate: "2003-08-01",
                issues: 70,
                annuals: 0
            },
            {
                number: 4,
                startDate: "2013-01-01",
                endDate: "2014-03-01",
                issues: 17,
                annuals: 0
            },
            {
                number: 5,
                startDate: "2014-04-01",
                endDate: "2015-02-01",
                issues: 15,
                annuals: 1
            },
            {
                number: 6,
                startDate: "2018-08-01",
                endDate: "2022-10-01",
                issues: 48,
                annuals: 0
            },
            {
                number: 7,
                startDate: "2022-11-01",
                endDate: "",
                issues: 33,
                annuals: 1
            }
        ],
        ongoing: true,
        mainCharacter: {
            name: "Mister Fantastic",
            alias: "Reed Richards"
        },
        supportingCast: ["Sue Storm", "Johnny Storm", "Ben Grimm", "Doctor Doom", "Franklin Richards", "Galactus"],
        creators: [
            {
                name: "Stan Lee",
                description:
                    "Stan Lee was a famous American comic book writer, editor, publisher and producer. Some of his most famous characters include Spider-Man, the Hulk, Iron Man, Doctor Doom, and the Fantastic Four. "
            },
            {
                name: "Jack Kirby",
                description:
                    "Jack Kirby was a famous American comic book artist. Some of his most famous creations include Captain America, Thor, The Hulk, Iron-Man, Black Panther, the Fantastic Four, and the X-Men."
            }
        ],
        coverImage: "images/thefantasticfour.webp"
    }
];

/****************************GENERAL FUNCTIONS***********************************/
const capitalise = (input) => {
    let words = input.split(" "); //fill words array with each individual word
    let output = ""; //empty string

    words.forEach(
        (word) => (output += word.charAt(0).toUpperCase() + word.substring(1, word.length).toLowerCase() + " ")
    );

    return output;
};

const creatorObject = (key1, value1, key2, value2) => {
    return {
        [key1]: value1,
        [key2]: value2
    };
};

const volumeObject = (value1, value2, value3, value4, value5) => {
    return {
        ["number"]: value1,
        ["startDate"]: value2,
        ["endDate"]: value3,
        ["issues"]: value4,
        ["annuals"]: value5
    };
};

//local storage
let comics = localStorage.getItem("comics") ? JSON.parse(localStorage.getItem("comics")) : defaultComics;

//main table
setTimeout(() => {
      document.querySelector("#mainTable").innerHTML = libraryTemplate(comics);
    }, 3000);

let libraryTemplate = Handlebars.compile(document.querySelector("#mainLibrary").innerHTML);


//refresh table
const updateTable = () => {
    document.querySelector("#mainTable").innerHTML = libraryTemplate(comics);
};

//close any open dialogs, all close buttons
closeButtons = document.querySelectorAll(".closeButton");
dialogs = document.querySelectorAll("dialog");
closeButtons.forEach((button) =>
    button.addEventListener("click", (evt) => {
        dialogs.forEach((dialog) => dialog.close());
    })
);

/****************************ADD SERIES***********************************/
const addSeriesButton = document.querySelector("#addSeriesButton");
const addSeriesDialog = document.querySelector("#addSeriesDialog");
const addSeriesForm = document.querySelector("#addSeriesForm");

//show dialog
addSeriesButton.addEventListener("click", (evt) => addSeriesDialog.showModal());

//when form submitted
addSeriesForm.addEventListener("submit", (evt) => {
    evt.preventDefault();
    let creatorsInput = [];

    //capitalise everything
    let capitalTitle = capitalise(addSeriesForm.elements.title.value.toString());
    let capitalMainCharacterName = capitalise(addSeriesForm.elements.mainCharacterName.value.toString());
    let capitalMainCharacterAlias = capitalise(addSeriesForm.elements.alias.value.toString());
    let supportingCastArray = addSeriesForm.elements.supportingCast.value.split(",");
    let capitalSupportingCast = [];
    supportingCastArray.forEach((castName) => capitalSupportingCast.push(capitalise(castName.toString())));

    //go through created inputs for creator and add them to an array
    creatorsNameInputted = document.querySelectorAll(".creatorsNameInput");
    creatorsNameInputtedValues = [];
    creatorsNameInputted.forEach((creatorInputted) => creatorsNameInputtedValues.push(creatorInputted.value));
    creatorsDescInputted = document.querySelectorAll(".creatorsDescInput");
    creatorsDescInputtedValues = [];
    creatorsDescInputted.forEach((creatorInputted) => creatorsDescInputtedValues.push(creatorInputted.value));
    // turn the arrays into an array of creator objects
    creatorsFormInputsDivs = document.querySelectorAll(".creatorsFormInputsDiv");
    for (let i = 0; i < creatorsFormInputsDivs.length; i++) {
        creatorsInput.push(
            creatorObject("name", creatorsNameInputtedValues[i], "description", creatorsDescInputtedValues[i])
        );
    }

    //get image
    let image = addSeriesForm.elements.coverImage.files[0].name;
    let imagePath = "images/" + image;

    //create the new object
    newSeries = {
        title: capitalTitle,
        volumes: [],
        ongoing: addSeriesForm.elements.ongoing.value,
        mainCharacter: {
            name: capitalMainCharacterName,
            alias: capitalMainCharacterAlias
        },
        supportingCast: capitalSupportingCast,
        creators: creatorsInput,
        coverImage: imagePath
    };

    //push new object to array
    comics.unshift(newSeries);
    //update local storage
    localStorage.setItem("comics", JSON.stringify(comics));
    //empty and close form
    addSeriesForm.reset();
    addSeriesDialog.close();
    //update table
    updateTable();
});

numberOfCreatorsInput = document.querySelector("#numberOfCreators"); //number input in form
creatorsInputDiv = document.querySelector("#creatorsInputDiv"); //area in form

//create input fields depending on number of creators selected
numberOfCreatorsInput.addEventListener("change", (evt) => {
    console.log(numberOfCreatorsInput.value);
    creatorsInputDiv.innerHTML = "";
    for (let i = 0; i < numberOfCreatorsInput.value; i++) {
        creatorsInputDiv.insertAdjacentHTML(
            "beforeend",
            `<div class="creatorsFormInputsDiv">
            <label for="creator${[i]}Name">Name</label>
            <input type="text" id="creator${[i]}Name" name="creator${[i]}Name" class="creatorsNameInput" required>
            <label for="creator${[i]}Description">Description (optional)</label>
            <textarea name="creator${[i]}Description" id="creator${[i]}Description" class="creatorsDescInput"></textarea>
            </div>`
        );
    }
});

/****************************EDIT A SERIES***********************************/
const editSeriesButton = document.querySelector("#editSeries");
const editSeriesForm = document.querySelector("#editSeriesForm");
const editSeriesDetailsForm = document.querySelector("#editSeriesDetails");

const selectMenuTemplate = Handlebars.compile(document.querySelector("#selectSeries").innerHTML);
let selectedIndex = 0;

editSeriesButton.addEventListener("click", (evt) => {
    document.querySelector("#selectPlaceholder").innerHTML = selectMenuTemplate(comics);
    document.querySelector("#editSeriesDialog").showModal();
});

editSeriesForm.addEventListener("submit", (evt) => {
    evt.preventDefault();

    selectedIndex = editSeriesForm.elements.seriesOptions.value;
    document.querySelector("#editTitle").innerHTML = `Editing ${comics[selectedIndex].title}`;
    document.querySelector("#editSeriesDialog").close();
    document.querySelector("#editSeriesDialogSecond").showModal();
});

const numberOfVolumesInput = document.querySelector("#numberOfVolumes"); //number input in form
const volumesInputDiv = document.querySelector("#volumesInputDiv"); //area in form

//create input fields depending on number of volumes selected
numberOfVolumesInput.addEventListener("change", (evt) => {
    console.log(numberOfVolumesInput.value);
    volumesInputDiv.innerHTML = "";
    for (let i = 0; i < numberOfVolumesInput.value; i++) {
        volumesInputDiv.insertAdjacentHTML(
            "beforeend",
            `<div class="volumesFormInputsDiv">
            
            <label for="volume${[i]}Number">Volume Number</label>
            <input type="number" id="volume${[i]}Number" name="volume${[i]}Number" class="volumesNumberInput" placeholder="${i + 1}"required>
            
            <label for="volumes${[i]}StartDate">Start Date</label>
            <input type="date" name="volumes${[i]}StartDate" id="volumes${[i]}StartDate" class="volumesStartDateInput" required></input>
            
            <label for="volumes${[i]}EndDate">End Date (if applicable)</label>
            <input type="date" name="volumes${[i]}StartDate" id="volumes${[i]}StartDate" class="volumesEndDateInput"></input>
           
           <label for="volumes${[i]}Issues">Issues</label>
           <input type="number" name="volumes${[i]}Issues" id="volumes${[i]}Issues" class="volumesIssuesInput"></input>
           
           <label for="volumes${[i]}Annuals">Annuals</label>
           <input type="number" name="volumes${[i]}Annuals" id="volumes${[i]}Annuals" class="volumesAnnualsInput"></input>
           
            </div>`
        );
    }
});

editSeriesDetailsForm.addEventListener("submit", (evt) => {
    evt.preventDefault();

    //go through created inputs for volume and add them to an array
    const arrayPusher = (arrayName, inputName) => {
        document
            .querySelectorAll(`.volumes${inputName}Input`)
            .forEach((volumeInputted) => arrayName.push(volumeInputted.value));
        console.log(arrayName);
    };
    
    let volumeNumbers = [];
    let volumeStartDates = [];
    let volumeEndDates = [];
    let volumeIssuesQuantity = [];
    let volumeAnnualsQuantity = [];
    
    arrayPusher(volumeNumbers, "Number");
    arrayPusher(volumeStartDates, "StartDate");
    arrayPusher(volumeEndDates, "EndDate");
    arrayPusher(volumeIssuesQuantity, "Issues");
    arrayPusher(volumeAnnualsQuantity, "Annuals");
    
    let volumesInput = [];

    // turn the arrays into an array of creator objects
    let volumesFormInputsDivs = document.querySelectorAll(".volumesFormInputsDiv");
    for (let i = 0; i < volumesFormInputsDivs.length; i++) {
         comics[selectedIndex].volumes.push(
            volumeObject(
                volumeNumbers[i],
                volumeStartDates[i],
                volumeEndDates[i],
                volumeIssuesQuantity[i],
                volumeAnnualsQuantity[i]
            )
        );
    }

    localStorage.setItem("comics", JSON.stringify(comics));
    
    //empty and close form
    editSeriesDetailsForm.reset();
    document.querySelector("#editSeriesDialogSecond").close();
    //update table
    updateTable();
});

/****************************REMOVE A SERIES***********************************/
const removeSeriesTemplate = Handlebars.compile(document.querySelector("#viewSeriesRemove").innerHTML);

const removeSeriesButton = document.querySelector("#removeSeries");

removeSeriesButton.addEventListener("click", (evt) => {
    document.querySelector("#mainTable").innerHTML = removeSeriesTemplate(comics);
    const goBack = document.querySelector(".goBack");
    goBack.addEventListener("click", (evt) => updateTable());

    const removeSeriesTable = document.querySelector("#removeTable");
    removeSeriesTable.addEventListener("click", (evt) => {
        if (evt.target.matches("button")) {
            deleteRec = comics.findIndex((comic) => comic.title === evt.target.dataset.id);
            comics.splice(deleteRec, 1);
            updateTable();
        }
    });
});

/****************************VIEW SERIES***********************************/
const seriesDetailsTemplate = Handlebars.compile(document.querySelector("#viewSeriesDetails").innerHTML);

const viewSeriesButton = document.querySelector("#viewSeries");
const viewSeriesDialog = document.querySelector("#viewSeriesDialog");
const viewSeriesForm = document.querySelector("#viewSeriesForm");

viewSeriesButton.addEventListener("click", (evt) => {
    document.querySelector("#viewPlaceholder").innerHTML = selectMenuTemplate(comics);
    viewSeriesDialog.showModal();
});

const showDetails = (index) => {
    document.querySelector("#mainTable").innerHTML = seriesDetailsTemplate(comics[index]);
    const goBack = document.querySelector(".goBack");
    goBack.addEventListener("click", (evt) => updateTable());
};

viewSeriesForm.addEventListener("submit", (evt) => {
    evt.preventDefault();

    showDetails(viewSeriesForm.elements.seriesOptions.value);
    viewSeriesDialog.close();
});

/****************************SHOW RANDOM SERIES***********************************/
const randomButton = document.querySelector("#randomSeries");
randomButton.addEventListener("click", (evt) => {
    let randomSelection = Math.floor(Math.random() * comics.length);
    showDetails(randomSelection);
});

/****************************RESET LIBRARY***********************************/
resetSeriesButton = document.querySelector("#resetSeries");
resetSeriesDialog = document.querySelector("#resetSeriesDialog");
resetYesButton = document.querySelector("#resetYes");

resetSeriesButton.addEventListener("click", (evt) => resetSeriesDialog.showModal());
resetYesButton.addEventListener("click", (evt) => {
    //fill comics array and overwrite existing contents
    comics = defaultComics;
    //update localStorage
    localStorage.setItem("comics", JSON.stringify(comics));
    //close dialog
    resetSeriesDialog.close();
    //refresh table
    updateTable();
});

/****************************HELP BUTTON***********************************/
const helpButton = document.querySelector("#help");
const helpDialog = document.querySelector("#helpDialog");
helpButton.addEventListener("click", (evt) => helpDialog.showModal());

