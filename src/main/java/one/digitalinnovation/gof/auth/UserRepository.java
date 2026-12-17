package one.digitalinnovation.gof.auth;

import java.util.Optional;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

@Repository
public class UserRepository {
    private final JdbcTemplate jdbc;

    public UserRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public User create(String name, String email, String passwordHash) {
        KeyHolder key = new GeneratedKeyHolder();
        jdbc.update(connection -> {
            var statement = connection.prepareStatement(
                    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
                    new String[]{"id"});
            statement.setString(1, name);
            statement.setString(2, email);
            statement.setString(3, passwordHash);
            return statement;
        }, key);
        return new User(key.getKey().longValue(), name, email);
    }

    public Optional<User> findByEmail(String email) {
        return jdbc.query("SELECT id, name, email FROM users WHERE email = ?",
                        (rs, row) -> new User(rs.getLong("id"), rs.getString("name"), rs.getString("email")),
                        email)
                .stream().findFirst();
    }

    public Optional<String> findPasswordHash(String email) {
        return jdbc.query("SELECT password_hash FROM users WHERE email = ?",
                        (rs, row) -> rs.getString(1), email)
                .stream().findFirst();
    }
}
