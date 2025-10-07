<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    
    <xsl:output method="html" indent="yes"/>
    
    <xsl:template match="/">
        <html>
            <head>
                <title>College Departments</title>
                <link rel="stylesheet" type="text/css" href="style.css"/>
            </head>
            <body>
                
                <!-- 👇 Header with your details -->
                <div style="text-align:center; margin-bottom:20px; font-weight:bold;">
                    Created by: Nitin Kumar  Roll No:2301640130084
                </div>
                
                <h1>College Departments</h1>
                
                <xsl:for-each select="college/department">
                    <div class="department">
                        <h2>
                            <xsl:value-of select="name"/>
                            <span class="deptid"> [<xsl:value-of select="@id"/>]</span>
                        </h2>
                        <p class="hod">
                            Head of Department: <strong><xsl:value-of select="hod"/></strong>
                        </p>
                        
                        <table class="faculty-table">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Designation</th>
                                <th>Email</th>
                                <th>Phone</th>
                            </tr>
                            <xsl:for-each select="faculty">
                                <tr>
                                    <td><xsl:value-of select="@id"/></td>
                                    <td><xsl:value-of select="fname"/></td>
                                    <td><xsl:value-of select="designation"/></td>
                                    <td><xsl:value-of select="email"/></td>
                                    <td><xsl:value-of select="phone"/></td>
                                </tr>
                            </xsl:for-each>
                        </table>
                    </div>
                </xsl:for-each>
                
                <!-- 👇 Footer with your details -->
               
                
            </body>
        </html>
    </xsl:template>
</xsl:stylesheet>
