function Blog() {
    const  posts = [    
        { title: "Exploring the Mountains", content: "I recently went hiking in the mountains and it was an incredible experience. The views were breathtaking and the fresh air was invigorating." },
        { title: "A Day at the Beach", content: "Spending a day at the beach is always refreshing. The sound of the waves and the feel of the sand between my toes is pure bliss." },
        { title: "City Adventures", content: "Exploring a new city can be so exciting. From trying local cuisine to visiting historical landmarks, there's always something new to discover." }
    ];
    return(
        <section id="blog">
            <h2>Blog Posts</h2>
            {posts.map((post, index) => (
                <article key={index}>
                    <h3>{post.title}</h3>
                    <p>{post.content}</p>
                </article>
            ))}
        </section>
    );
}
export default Blog;    
