# psudo code for myAircraft

use Vite to create the following react app.
  the app should have a home page, a my AC page, a milAC page, and a harmon page. app  max width of 800px and be responsive down to 395 px.

  all pages should be in a single folder called pages. within pages each page will have its own folder named for the page. It will contain a css and a js file for the named page. Use the react css Modules feature.

each page will have a header, a navbar, body and footer

the page headers should read:
  Home page -- Collegedale International
  myAC page -- Aircraft I Have Owned
  milAc page -- Aircraft I Have Flown
  harmon page  -- The Harmon Build

the navbar, light blue, should span the page and should have a logo, airplane.png, on the left end with 4 buttons, dark blue background with white letters,  on the right: Home, My AC, AF AC, Harmon as titles. active buttons should be red background white letters. the logo and buttons should remain on one line no matter the width of the navbar..

  the home page will have a single photo max width of the app-container. That photo is Collegedale AP.jpg in public folder.  
  
   The other pages will have multiple photos each with a max-width each 150px.  Clicking on any of these photos will bring up a enlarged display of that photo with its displayName showing  below the photo. The underlying page will be visable thru a blured covering. Clicking on the enlarged photo or a return button will return to the multiple photo page.  The return button will be in top right corner. It will be red with white letters border-radius of 3px.

  store the photo  and display names in a folder of this formt:
  export const photoSets = {
    home: [
      { photo: "img1.jpg", displayName: "Sunset" },
    ],
    myAC: [
      { photo: "img1.jpg", displayName: "Beach" },
      { photo: "img2.jpg", displayName: "Forest" }
    ],
    milAC: [
      { photo: "img1.jpg", displayName: "City Lights" },
      { photo: "img2.jpg", displayName: "Bridge" }
    ],
    harmon: [
      { photo: "img1.jpg", displayName: "City Lights" },
      { photo: "img2.jpg", displayName: "Bridge" }
    ]
  };

use the folders in public folder to load the photoSets jpg photo elements. use jpg name for each displayName.
