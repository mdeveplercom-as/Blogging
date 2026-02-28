from django.shortcuts import render,redirect
from blogs.models import Category,Blog
from . forms import RegisterationForm
from django.contrib.auth.forms import AuthenticationForm
from django.contrib import auth
from django.contrib.auth.decorators import login_required




def home(request):
    # featured_post = Blog.objects.filter(is_featured=True,status='Published').order_by('updated_at')
    featured_post = Blog.objects.filter(is_featured=True, status='Published').order_by('updated_at')
    # print(featured_post)
    posts = Blog.objects.filter(is_featured=False,status='Published')
    # print(posts)
    about_post = posts.first() 
    context = { 
       
        'featured_post':featured_post,
        'posts':posts,
        'about_post':about_post
    }
    return render(request,'home.html',context)


# ============================================

def register(request):
    if request.method == "POST":
        form = RegisterationForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('login')
        else:
            print(form.errors)
    else:
        form = RegisterationForm()
    context = {
        'form':form,
    }
    return render(request,'register.html',context)


# ============================================

def login(request):
    if request.method == "POST":
        form = AuthenticationForm(request, request.POST)
        if form.is_valid():
            username = form.cleaned_data['username']
            password = form.cleaned_data['password']
            
            user = auth.authenticate(username=username, password=password)  # fixed typo
            if user is not None:
                auth.login(request, user)
                return redirect('home')
        
    else:
        form = AuthenticationForm()
    
    context = {
        'form': form,
    }
    return render(request, 'login.html', context)

# ============================================

def logout(request):
    auth.logout(request)
    return redirect('home')