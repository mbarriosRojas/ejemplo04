import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BlogService {

  private apiUrl = 'https://localhost:3000/api/blogs';

  constructor(private http: HttpClient) { }

  getBlogs() {
    return this.http.get(this.apiUrl);
  }

  postBlog(blog: any) {
    return this.http.post(this.apiUrl, blog);
  }
}
