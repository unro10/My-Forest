const animals = [
    "🦊 익명여우",
    "🐱 익명고양이",
    "🐰 익명토끼",
    "🐻 익명곰",
    "🐼 익명판다",
    "🐸 익명개구리",
    "🐯 익명호랑이"
];

let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts(){
    localStorage.setItem("posts", JSON.stringify(posts));
}

function addPost(){

    const input = document.getElementById("postInput");
    const content = input.value.trim();

    if(content === ""){
        alert("내용을 입력해주세요.");
        return;
    }

    const randomAnimal =
        animals[Math.floor(Math.random()*animals.length)];

    posts.unshift({
        id: Date.now(),
        author: randomAnimal,
        content: content,
        likes: 0
    });

    savePosts();

    input.value = "";

    renderPosts();
}

function likePost(id){

    const post = posts.find(p => p.id === id);

    if(post){
        post.likes++;
        savePosts();
        renderPosts();
    }
}

function deletePost(id){

    posts = posts.filter(p => p.id !== id);

    savePosts();
    renderPosts();
}

function renderPosts(){

    const container = document.getElementById("posts");

    container.innerHTML = "";

    posts.forEach(post => {

        container.innerHTML += `
            <div class="post">
                <div class="author">${post.author}</div>

                <div>${post.content}</div>

                <div class="actions">
                    ❤️ ${post.likes}
                    <button onclick="likePost(${post.id})">
                        좋아요
                    </button>

                    <button onclick="deletePost(${post.id})">
                        삭제
                    </button>
                </div>
            </div>
        `;
    });
}

renderPosts();