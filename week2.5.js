import React from &#39;react&#39;;

function UserInfo({ name, age }) {
return (
&lt;p className=&quot;info&quot;&gt;
User &lt;strong&gt;{name}&lt;/strong&gt; is &lt;strong&gt;{age}&lt;/strong&gt; years old.
&lt;/p&gt;

);
}

export default UserInfo;