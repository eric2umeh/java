package com.eric.operationshub.config;

import com.zaxxer.hikari.HikariDataSource;
import java.net.URI;
import javax.sql.DataSource;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.jdbc.DataSourceProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.context.annotation.Profile;
import org.springframework.util.StringUtils;

@Configuration
@Profile("prod")
public class CloudDatabaseConfig {

    @Bean
    @Primary
    @ConfigurationProperties("spring.datasource")
    public DataSourceProperties dataSourceProperties() {
        return new DataSourceProperties();
    }

    @Bean
    @Primary
    public DataSource dataSource(
            DataSourceProperties properties,
            @Value("${DATABASE_URL:}") String databaseUrl) {

        if (StringUtils.hasText(databaseUrl)) {
            applyDatabaseUrl(properties, databaseUrl);
        }

        return properties.initializeDataSourceBuilder()
                .type(HikariDataSource.class)
                .build();
    }

    private void applyDatabaseUrl(DataSourceProperties properties, String databaseUrl) {
        URI uri = URI.create(databaseUrl.replace("postgres://", "postgresql://"));
        String username = extractUserInfo(uri.getUserInfo(), true);
        String password = extractUserInfo(uri.getUserInfo(), false);
        String jdbcUrl = "jdbc:postgresql://%s:%d%s".formatted(
                uri.getHost(),
                uri.getPort() == -1 ? 5432 : uri.getPort(),
                uri.getPath());

        properties.setUrl(jdbcUrl);
        properties.setUsername(username);
        properties.setPassword(password);
    }

    private String extractUserInfo(String userInfo, boolean username) {
        if (!StringUtils.hasText(userInfo)) {
            return "";
        }
        int separator = userInfo.indexOf(':');
        if (separator == -1) {
            return username ? userInfo : "";
        }
        return username ? userInfo.substring(0, separator) : userInfo.substring(separator + 1);
    }
}
