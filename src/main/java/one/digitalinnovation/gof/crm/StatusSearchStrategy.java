package one.digitalinnovation.gof.crm;

import java.util.Locale;
import org.springframework.stereotype.Component;

@Component("status")
public class StatusSearchStrategy implements ClientSearchStrategy {
    @Override
    public boolean matches(Client client, String query) {
        return client.status() != null
                && client.status().toLowerCase(Locale.ROOT).contains(query.toLowerCase(Locale.ROOT));
    }
}
