package one.digitalinnovation.gof.crm;

import java.util.List;
import java.util.Map;
import one.digitalinnovation.gof.auth.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class ClientService {
    private final ClientRepository clients;
    private final Map<String, ClientSearchStrategy> searchStrategies;

    public ClientService(ClientRepository clients, Map<String, ClientSearchStrategy> searchStrategies) {
        this.clients = clients;
        this.searchStrategies = searchStrategies;
    }

    public List<Client> search(String query, String strategyName) {
        List<Client> allClients = clients.findAll();
        if (query == null || query.isBlank()) {
            return allClients;
        }
        ClientSearchStrategy strategy = searchStrategies.get(strategyName.toLowerCase());
        if (strategy == null) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "strategy must be one of: name, city, status");
        }
        String normalizedQuery = query.trim();
        return allClients.stream().filter(client -> strategy.matches(client, normalizedQuery)).toList();
    }

    public Client get(long id) {
        return clients.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Client not found"));
    }

    public Client create(ClientRequest request) {
        return clients.create(request);
    }

    public Client update(long id, ClientRequest request) {
        return clients.update(id, request)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Client not found"));
    }

    public void delete(long id) {
        if (!clients.delete(id)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Client not found");
        }
    }
}
