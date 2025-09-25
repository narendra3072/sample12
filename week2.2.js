import React, { useState, useEffect } from &#39;react&#39;;

function UsersList() {
const [users, setUsers] = useState([]);

// Fetch data from API on component mount

useEffect(() =&gt; {
fetch(&#39;https://jsonplaceholder.typicode.com/users&#39;) // sample public API
.then(response =&gt; response.json())
.then(data =&gt; setUsers(data))
.catch(error =&gt; console.error(&#39;Error fetching data:&#39;, error));
}, []); // Empty dependency array → runs only once after initial render

return (
&lt;div style={{ padding: &#39;20px&#39; }}&gt;
&lt;h2&gt;User List (Fetched using useEffect)&lt;/h2&gt;
&lt;ul&gt;
{users.map(user =&gt; (
&lt;li key={user.id}&gt;
&lt;strong&gt;{user.name}&lt;/strong&gt; - {user.email}
&lt;/li&gt;
))}
&lt;/ul&gt;
&lt;/div&gt;
);
}

export default UsersList;