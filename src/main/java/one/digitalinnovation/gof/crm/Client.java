package one.digitalinnovation.gof.crm;

public record Client(
        long id,
        String name,
        String email,
        String phone,
        String zipCode,
        String city,
        String company,
        String title,
        String owner,
        String status) {
}
