from django.shortcuts import render,redirect,get_object_or_404
from django.http import HttpResponse,HttpResponseRedirect
from .models import Blog,Category,Comment
from django.db.models import Q

# ==============================================
# ==============================================
# ==============================================
def post_by_categroy(request,category_id):
    posts = Blog.objects.filter(status='Published',category = category_id)
    # print(posts)
    
    # agar category hai try nahi hai tu excepts
    try:        
        category = Category.objects.get(pk=category_id)
    except:
        return redirect('home')
    
    
    # agar category hai  nahi hai tu user ko show karo show karo kai page not found 
    # category = get_object_or_404(Category,pk=category_id)
    
    context = {
        'posts':posts,
        'category':category
    }
    return render(request,'post_by_category.html',context)

# ==============================================
# 
# ==============================================
# ==============================================

def blogs(request,slug):
    single_blog = get_object_or_404(Blog,slug=slug, status = "Published")
    # print(single_blog)
    if request.method == "POST":
        comment = Comment()
        comment.user = request.user
        comment.blog = single_blog
        comment.comment = request.POST['comment']
        comment.save()
        return HttpResponseRedirect(request.path_info)    
    # comments
    comments = Comment.objects.filter(blog=single_blog)
    comments_count = comments.count()
    # print(comments)
    context = {
        'single_blog':single_blog,
        'comments':comments,
        'comments_count':comments_count,
        #blog.html ki ma print kigi
    }
    return render(request,'blogs.html',context)
# ==============================================
# ==============================================



def search(request):
    keyword = request.GET.get("keyword")
    # print(keyword)
    blogs = Blog.objects.filter(Q(title__icontains=keyword) | Q(short_descriptions__icontains=keyword) | Q(blog_body__icontains=keyword), status="Published")
    context = {
        'blogs' : blogs,
        'keyword':keyword,
    }
    return render(request,'search.html',context)





# ==============================================
# ==============================================
# ==============================================