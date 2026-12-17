package one.digitalinnovation.gof.crm;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ClientRequest(
        @NotBlank @Size(max = 160) String name,
        @Email @Size(max = 254) String email,
        @Size(max = 40) String phone,
        @Size(max = 20) String zipCode,
        @Size(max = 120) String city,
        @Size(max = 160) String company,
        @Size(max = 120) String title,
        @Size(max = 120) String owner,
        @NotBlank @Size(max = 60) String status) {
}
