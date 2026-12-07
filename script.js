const addApplicationBtn = document.querySelector("#addApplicationBtn");
const applicationForm = document.querySelector("#applicationForm");
const applicationModal = document.querySelector("#applicationModal");
const closeModal = document.querySelector("#closeModal");
const companyInput = document.querySelector("#companyInput");
const jobTitleInput = document.querySelector("#jobTitleInput");
const locationInput = document.querySelector("#locationInput");
const dateInput = document.querySelector("#dateInput");
const statusInput = document.querySelector("#statusInput");
const saveApplicationBtn = document.querySelector("#saveApplicationBtn");
const applicationsContainer = document.querySelector("#applicationsContainer");
const searchInput = document.querySelector("#searchInput");
const statusFilter = document.querySelector("#statusFilter");
const totalApplications = document.querySelector("#totalApplications");
const appliedCount = document.querySelector("#appliedCount");
const interviewCount = document.querySelector("#interviewCount");
const offerCount = document.querySelector("#offerCount");
const sortFilter = document.querySelector("#sort-filter");
const emptyState = document.querySelector("#emptyState");
const notification = document.querySelector("#notification")

//ADD APPLICATION BTN

addApplicationBtn.addEventListener("click", () => {
    applicationModal.style.display = "flex"
    saveApplicationBtn.textContent = "Save Application"
    
})

//x btn

closeModal.addEventListener("click", () => {
    applicationModal.style.display = "none"
})

//SAVE APPLICATION BTN

let applications = JSON.parse(localStorage.getItem("applications")) || [];
let editIndex = null

applicationForm.addEventListener("submit", (event) => {
    event.preventDefault();

     const newApplication = {
        company: companyInput.value,
        jobTitle: jobTitleInput.value,
        location: locationInput.value,
        date: dateInput.value,
        status: statusInput.value
    }

    if(editIndex !== null){
        applications.splice(editIndex, 1, newApplication)
        saveApplications()
        displayApplication(applications)
        updateStats()
        showNotification("Application updated successfully")
       
        editIndex = null
    }
    
    else {
        const isDuplicate = applications.some(application => 
            application.company.toLowerCase() === newApplication.company.toLowerCase() 
            && application.jobTitle.toLowerCase() === newApplication.jobTitle.toLowerCase()
        )

        if(isDuplicate){
            alert("You've already added this application!");
            return
        }
        applications.push(newApplication);
        saveApplications();
        displayApplication(applications);
        updateStats();
        showNotification("Application added successfully")
        
    }
    applicationForm.reset()
    applicationModal.style.display = "none"
    console.log(applications)
})

//display applications on web page

function displayApplication(formDetails){

    document.querySelectorAll(".application-card").forEach(card =>{
        card.remove()
    })
    
      if(applications.length === 0){
            emptyState.style.display = "block"
            
        }

        else{
            emptyState.style.display = "none"
        }

    formDetails.forEach((form, index) => {
        const card = document.createElement("div");
        const cardHead = document.createElement("div");
        const cardDetails = document.createElement("div");
        const cardActions = document.createElement("div");
        const companyName = document.createElement("p");
        const jobTitle = document.createElement("h3");
        const location = document.createElement("p");
        const applicationDate = document.createElement("p");
        const applicationStatus = document.createElement("p");
        const deleteBtn = document.createElement("button")
        const editBtn = document.createElement("button")

        companyName.textContent = `Company Name: ${form.company}`;
        jobTitle.textContent = `Job Title: ${form.jobTitle}`;
        location.textContent = `Location: ${form.location}`;
        applicationDate.textContent = `Date: ${form.date}`;
        applicationStatus.textContent = `Status: ${form.status}`;
        deleteBtn.textContent = "Delete"
        deleteBtn.classList.add("delete-btn")
        editBtn.classList.add("edit-btn")
        editBtn.textContent = "Edit"
        card.classList.add("application-card")
        cardHead.classList.add("card-header")
        cardDetails.classList.add("card-details")
        cardActions.classList.add("card-actions")

        cardHead.append(jobTitle, applicationStatus);
        cardDetails.append(companyName, location, applicationDate);
        cardActions.append(editBtn, deleteBtn)

        card.append(
            cardHead,
            cardDetails,
            cardActions
        )
        
            applicationsContainer.append(card)
        
        //DeleteBTN
        deleteBtn.dataset.index = index;
       
         deleteBtn.addEventListener("click", () => {
             const index = Number(deleteBtn.dataset.index)
             const shouldDelete = confirm(
                "Are you sure you want to delete this application"
             );
             if(!shouldDelete) return;


            applications = applications.filter((form, i) => {
                return i !== index;

        });

        saveApplications();
        displayApplication(applications);
        updateStats()

        showNotification("Application deleted successfully")
        
    })

    //EDIT BTN

    editBtn.dataset.index = index;

    editBtn.addEventListener("click", () => {
        const index = Number(editBtn.dataset.index);
        editIndex = index

         applicationModal.style.display = "flex";
         saveApplicationBtn.textContent = "Update Application"

        const editApplication = applications[index];

        companyInput.value = editApplication.company
        jobTitleInput.value = editApplication.jobTitle
        locationInput.value = editApplication.location
        dateInput.value = editApplication.date
        statusInput.value = editApplication.status

        


})
}

    )}

//Save function

function saveApplications(){
    localStorage.setItem("applications", JSON.stringify(applications));
}

displayApplication(applications)

      
    function applyFilters(){
     const searchTerm = searchInput.value
     const selectedStatus = statusFilter.value
     const sort = sortFilter.value

      const filteredApplications = applications.filter((search) => {
        const companyMatch =  search.company.toLowerCase().includes(searchTerm.toLowerCase());
        const jobMatch = search.jobTitle?.toLowerCase().includes(searchTerm.toLowerCase());
        const locationMatch = search.location?.toLowerCase().includes(searchTerm.toLowerCase());

        const statusMatch = selectedStatus === "all" || search.status === selectedStatus;

        return (companyMatch || jobMatch || locationMatch) && statusMatch;
})
       
        filteredApplications.sort((a,b) =>{ 
            if(sort === "newest"){
               return new Date(a.date) - new Date(b.date)
    }


    else{
        return new Date(b.date) - new Date(a.date)
    }
     
        
})
     displayApplication(filteredApplications)
    }

//status filter
 statusFilter.addEventListener("change", applyFilters)

 //search input

 searchInput.addEventListener("input", applyFilters)

 //sort filter

 sortFilter.addEventListener("change", applyFilters)

 //DISPLAY STATS

 function updateStats(){
   
  const appliedCountFilter = applications.filter((application) =>{
       return application.status === "Applied"
   })
  const interviewCountFilter = applications.filter((application) =>{
       return application.status === "Interview"
   })
  const offerCountFilter = applications.filter((application) =>{
       return application.status === "Offer"
   })

    console.log(appliedCountFilter)
     appliedCount.textContent = appliedCountFilter.length;
     interviewCount.textContent = interviewCountFilter.length;
     offerCount.textContent = offerCountFilter.length
      totalApplications.textContent = applications.length;
 }

 updateStats()

//NOTIFICATION

 function showNotification(message){
    notification.textContent = message
    notification.classList.add("show")

    setTimeout(() => {
        notification.classList.remove("show")
    }, 2500)
 }

 
 
