import React from &#39;react&#39;;
import UserGreeting from &#39;./UserGreeting&#39;;
import UserInfo from &#39;./UserInfo&#39;;
import &#39;./App.css&#39;;
function App() {
const user = {
name: &#39;NANDINI&#39;,
age: 24
};

return (
&lt;div className=&quot;app-container&quot;&gt;
&lt;div className=&quot;card&quot;&gt;
&lt;h2&gt;Sharing Data Using Props&lt;/h2&gt;
&lt;UserGreeting name={user.name} /&gt;
&lt;UserInfo name={user.name} age={user.age} /&gt;
&lt;/div&gt;
&lt;/div&gt;
);
}
export default App