<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html>
<head>
    <title>SkillSwap JSP Portal</title>
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
</head>
<body>
<h1>SkillSwap JSP + jQuery + AJAX</h1>
<p>This JSP page can be deployed on Tomcat and still consume the same Node/Express API.</p>
<button id="fetchSkills">Fetch Skills</button>
<ul id="skillList"></ul>

<script>
    $('#fetchSkills').on('click', function () {
        $.ajax({
            url: 'http://localhost:5000/api/skills/featured',
            method: 'GET',
            success: function (data) {
                $('#skillList').empty();
                data.forEach(function (skill) {
                    $('#skillList').append('<li>' + skill.title + ' (' + skill.category + ')</li>');
                });
            },
            error: function () {
                $('#skillList').html('<li>Unable to load skills.</li>');
            }
        });
    });
</script>
</body>
</html>
