import { Component, OnInit } from '@angular/core';
import { BlogService } from './blog.service';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent implements OnInit {
  title = '';
  content = '';
  blogs = [];

  constructor(private blogService: BlogService) { }

  ngOnInit(): void {
    this.blogService.getBlogs().subscribe((blogs: any) => {
      this.blogs = blogs;
    });
  }

  publishBlog() {
    const blog = {
      title: this.title,
      content: this.content
    };
    this.blogService.postBlog(blog).subscribe((response: any) => {
      console.log(response);
      this.blogs.push(blog);
      this.title = '';
      this.content = '';
    });
  }
}
