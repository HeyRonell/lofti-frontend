let profileService;

class ProfileService
{
    loadProfile()
    {
        const url = `${config.baseUrl}/profile`;

        axios.get(url)
             .then(response => {
                 templateBuilder.build("profile", {}, "main", () => {
                     // set the values here so names like O'Brien show correctly
                     document.querySelectorAll("#content input").forEach(input => {
                         input.value = response.data[input.id] ?? "";
                     });
                 });
             })
             .catch(error => {
                 const data = {
                     error: "Your profile didn't load. Try logging in again."
                 };

                 templateBuilder.append("error", data, "errors")
             })
    }

    updateProfile(profile)
    {

        const url = `${config.baseUrl}/profile`;

        axios.put(url, profile)
             .then(() => {
                 const data = {
                     message: "Profile saved."
                 };

                 templateBuilder.append("message", data, "errors")
             })
             .catch(error => {
                 const data = {
                     error: "Your profile wasn't saved. Try again."
                 };

                 templateBuilder.append("error", data, "errors")
             })
    }
}

document.addEventListener("DOMContentLoaded", () => {
   profileService = new ProfileService();
});
