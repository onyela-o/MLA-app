@Service
public class ProfileService {

    private final ProfileRepository profileRepository;

    @Autowired
    public ProfileService(ProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    public Profile getProfileByUserId(String userId) {
        Optional<Profile> profileOptional = profileRepository.findByUserId(userId);
        return profileOptional.orElse(null);
    }

    public Profile saveOrUpdateProfile(Profile profile) {
        Query query = new Query(Criteria.where("userId").is(profile.getUserId()));
        Update update = new Update()
            .set("firstName", profile.getFirstName())
            .set("lastName", profile.getLastName())
            .set("dateOfBirth", profile.getDateOfBirth())
            .set("exercisePreferences", profile.getExercisePreferences())
            .set("profilePictureUrl", profile.getProfilePictureUrl());
            
        Profile updatedProfile = mongoTemplate.findAndModify(query, update, Profile.class);
        if (updatedProfile == null) {
            return profileRepository.save(profile);
        } else {
            return updatedProfile;
        }
    }
}