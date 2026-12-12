import axios from "axios";

const API_URL = "/api/projects/";
const API_ADMIN_URL = "/api/admin/projects/";

const getAuthConfig = () => {
	const token = localStorage.getItem("token");

	return {
		headers: {
			Authorization: `Bearer ${token}`,
		},
	};
};

export const getProjects = async () => {
	const response = await axios.get(API_URL, getAuthConfig());

	return response.data;
};

export const getAdminProjects = async () => {
	const response = await axios.get(API_ADMIN_URL, getAuthConfig());

	return response.data;
};

export const getProject = async (id) => {
	const reponse = await axios.get(`${API_URL}${id}`, getAuthConfig());

	return reponse.data;
};

export const getProjectBySlug = async (slug) => {
	const response = await axios.get(`${API_URL}slug/${slug}`);

	return response.data;
};

export const updateProject = async (id, projectData) => {
	const response = await axios.put(
		`${API_URL}${id}`,
		projectData,
		getAuthConfig(),
	);

	return response.data;
};

export const syncProjects = async () => {
	const response = await axios.post(
		"/api/admin/projects/sync",
		{},
		getAuthConfig(),
	);

	return response.data;
};
