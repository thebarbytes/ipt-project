const forumLatest =
    "https://cdn.freecodecamp.org/curriculum/forum-latest/latest.json";
const forumTopicUrl = "https://forum.freecodecamp.org/t/";
const forumCategoryUrl = "https://forum.freecodecamp.org/c/";
const avatarUrl = "https://cdn.freecodecamp.org/curriculum/forum-latest";

const allCategories = {
    299: { category: "Career Advice", className: "career" },
    409: { category: "Project Feedback", className: "feedback" },
    417: { category: "freeCodeCamp Support", className: "support" },
    421: { category: "JavaScript", className: "javascript" },
    423: { category: "HTML - CSS", className: "html-css" },
    424: { category: "Python", className: "python" },
    432: { category: "You Can Do This!", className: "motivation" },
    560: { category: "Back-End Development", className: "backend" },
};

const postsContainer = document.getElementById("posts-container");

const timeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now - past;
    const minutes = Math.floor(diffMs / (1000 * 60));
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (minutes < 60) {
        return `${minutes}m ago`;
    }
    if (hours < 24) {
        return `${hours}h ago`;
    }
    return `${days}d ago`;
};

const viewCount = (views) => {
    if (views >= 1000) {
        return `${Math.floor(views / 1000)}k`;
    }
    return views;
};

const forumCategory = (id) => {
    let selectedCategory = {};
    if (Object.prototype.hasOwnProperty.call(allCategories, id)) {
        const { category, className } = allCategories[id];
        selectedCategory.category = category;
        selectedCategory.className = className;
    } else {
        selectedCategory.category = "General";
        selectedCategory.className = "general";
    }

    const url = `${forumCategoryUrl}${selectedCategory.className}/${id}`;
    return `<a href="${url}" class="category ${selectedCategory.className}">${selectedCategory.category}</a>`;
};

const avatars = (posters, users) => {
    return posters
        .map((poster) => {
            const user = users.find((u) => u.id === poster.user_id);
            if (!user) return "";
            const src = user.avatar_template.startsWith("/")
                ? `${avatarUrl}${user.avatar_template.replace("{size}", "30")}`
                : user.avatar_template.replace("{size}", "30");
            return `<img src="${src}" alt="${user.name}" />`;
        })
        .join("");
};

const showLatestPosts = (data) => {
    const { users, topic_list } = data;
    const { topics } = topic_list;

    postsContainer.innerHTML = topics
        .map((topic) => {
            const {
                id,
                title,
                views,
                posts_count,
                slug,
                posters,
                category_id,
                bumped_at,
            } = topic;

            const replies = posts_count - 1;
            const topicLink = `<a class="post-title" href="${forumTopicUrl}${slug}/${id}">${title}</a>`;
            const categoryLink = forumCategory(category_id);
            const avatarImgs = avatars(posters, users);
            const formattedViews = viewCount(views);
            const formattedTime = timeAgo(bumped_at);

            return `
        <tr>
          <td>
            ${topicLink}
            ${categoryLink}
          </td>
          <td>
            <div class="avatar-container">${avatarImgs}</div>
          </td>
          <td>${replies}</td>
          <td>${formattedViews}</td>
          <td>${formattedTime}</td>
        </tr>
      `;
        })
        .join("");
};

const fetchData = async () => {
    try {
        const res = await fetch(forumLatest);
        const data = await res.json();
        showLatestPosts(data);
    } catch (err) {
        console.log(err);
    }
};

fetchData();
