# where you put the functions that handle requests and send responses back

from django.shortcuts import render
#from django.http import HttpResponse   no need because we are using render now

#list of dictionaries
posts = [
    {
        'author': 'CoreyMS',
        'title': 'Blog Post 1',
        'content': 'First post content',
        'date_posted': 'August 27, 2018'
    },

    {
        'author': 'Jane Doe',
        'title': 'Blog Post 2',
        'content': 'Second post content',
        'date_posted': 'August 28, 2018'
    },
]

def get_posts():
    return posts


def home(request):
    page_posts = get_posts() 
    context = { ## a dictionary called context holds a key name called posts that holds dictionary posts
        ## that is ACCESSIBLE in our template, thats why we cna loop over it
        "posts": page_posts
    }
    
    return render(request, "blog/home.html", context) # still return http response in the background

def about (request):
    return render(request, 'blog/about.html', {'title': 'About'})
