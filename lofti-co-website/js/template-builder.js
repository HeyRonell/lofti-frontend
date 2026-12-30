// Loads an HTML file from the templates folder and puts it on the page.

let templateBuilder = {};

class TemplateBuilder
{
    // fills in a template and replaces what is inside target; callback runs afterward
    build(templateName, value, target, callback)
    {
        axios.get(`templates/${templateName}.html`)
            .then(response => {
                try
                {
                    const template = response.data;
                    const html = Mustache.render(template, value);
                    document.getElementById(target).innerHTML = html;

                    if(callback) callback();
                }
                catch(e)
                {
                    console.log(e);
                }
            })
    }

    // empties part of the page
    clear(target)
    {
        document.getElementById(target).innerHTML = "";
    }

    // adds a template without removing what is there; messages disappear after 3 seconds
    append(templateName, value, target)
    {
        axios.get(`templates/${templateName}.html`)
             .then(response => {
                 try
                 {
                     const template = response.data;
                     const html = Mustache.render(template, value);

                     const element = this.createElementFromHTML(html);
                     const parent = document.getElementById(target);
                     parent.appendChild(element);

                     if(target == "errors")
                     {
                         setTimeout(() => {
                             parent.removeChild(element);
                         }, 3000);
                     }
                 }
                 catch(e)
                 {
                     console.log(e);
                 }
             })
    }

    // turns HTML text into a real page element
    createElementFromHTML(htmlString)
    {
        const div = document.createElement('div');
        div.innerHTML = htmlString.trim();

        // Change this to div.childNodes to support multiple top-level nodes.
        return div.firstChild;
    }

}

// create the template builder when the page loads
document.addEventListener('DOMContentLoaded', () => {
    templateBuilder = new TemplateBuilder();
});
