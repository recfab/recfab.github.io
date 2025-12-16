---
id: "202401301547"
created: 2024-01-30T15:47:07-08:00
tags:
  - TIL
---
# Java `try` syntax feature I didn't know about

In Java, the `try` construct can take "arguments" before the curly braces. In this example, both of them are `Closable`, so perhaps it acts like the `using` statement in C#

https://git.hubteam.com/HubSpot/MySqlMigrator/blob/4bc0b3bae4d96488bf1838210d2d73cc560f83e6/MySqlMigratorData/src/main/java/com/hubspot/mysql/migrator/data/managers/CollapseMigrationFileManager.java#L86

```java
try (  
  HikariDataSource dataSource = (HikariDataSource) dataSourceFactory.create(  
    keyspace,  
    DatabaseType.SLAVE  
  );  
  Connection connection = dataSource.getConnection()  
) {  
  Set<String> tablesForKeyspace = getTablesForKeyspace(connection);  
  Set<String> tablesToCopy = getTablesToCopy(tablesForKeyspace);  
  
  Map<String, String> createTableStmts = getCreateTableStatements(  
    connection,  
    tablesToCopy  
  );  
  
  return generateMigrationFile(createTableStmts, keyspace);  
} catch (SQLException e) {  
  throw new RuntimeException(e);  
}
```
